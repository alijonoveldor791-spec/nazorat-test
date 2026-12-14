// O\'quvchi identifikatsiyasi va atomik urinishni boshlash.
import * as attemptsRepo from '../repositories/attempts-repo.mjs';
import * as resultsRepo from '../repositories/results-repo.mjs';
import * as retakesRepo from '../repositories/retakes-repo.mjs';
import { getClass } from './class-service.mjs';
import { findTest, requireAvailable } from './test-service.mjs';
import { requireOrigin } from './bank-policy-service.mjs';
import { fail } from '../lib/http.mjs';
import { hash, norm } from '../lib/identity.mjs';
import { string } from '../lib/validate.mjs';
import { scoringPolicy } from '../lib/scoring-policy.mjs';
import { prepareAttemptQuestions } from './question-bank-service.mjs';
import { secret } from '../lib/env.mjs';
import { sign } from '../lib/auth-token.mjs';
import { limit } from '../lib/rate-limit.mjs';
import { codeMatches } from '../lib/student-code.mjs';
import { currentAccess } from '../lib/access-context.mjs';

async function identity(payload, test) {
  const account = currentAccess()?.studentAccount;
  const cls = test.classIds.includes(payload.classId) ? await getClass(payload.classId) : null;
  if (!cls || !test.classIds.includes(cls.id)) fail('Bu test sinfingizga biriktirilmagan.', 403);
  let person;
  if (cls.students.length && currentAccess()?.role !== 'school_student') {
    person = cls.students.find((s) => codeMatches(payload.studentCode, s.accessCode));
    if (!person) fail("O'quvchi kodi noto'g'ri. O'qituvchingizdan shaxsiy kodni oling.", 403);
  } else
    person = {
      id: null,
      name: string(payload.name, 'Ism', 60),
      surname: string(payload.surname, 'Familiya', 60),
    };
  const key = account
    ? hash(test.id + '|' + cls.id + '|student:' + account.id)
    : hash(
        test.id +
          '|' +
          cls.id +
          '|' +
          norm(person.surname + ' ' + person.name) +
          (currentAccess()?.role === 'school_student' ? '|' + payload.browserKey : '')
      );
  return {
    key,
    classId: cls.id,
    grade: cls.name,
    studentId: person.id,
    ...(account ? { studentAccountId: account.id } : {}),
    name: person.name,
    surname: person.surname,
  };
}
function attemptView(attempt) {
  return {
    attemptToken: sign(
      {
        role: 'attempt',
        id: attempt.id,
        schoolId: attempt.schoolId || null,
        exp: attempt.tokenExpires || attempt.expires + 7 * 86400000,
      },
      secret()
    ),
    title: attempt.title,
    ...(attempt.subject ? { subject: attempt.subject } : {}),
    questions: attempt.questions.map((q) => ({
      ...(q.contentFormat ? { contentFormat: q.contentFormat } : {}),
      ...(q.section ? { section: q.section } : {}),
      q: q.q,
      options: q.options,
    })),
    identity: attempt.identity,
    deadline: attempt.deadline,
    started: attempt.started,
    attemptId: attempt.id,
    violationCount: attempt.violationCount || 0,
    screenshotCount: attempt.screenshotCount || 0,
    violationLimit: attempt.settings.violationLimit,
    screenshotLimit: attempt.settings.screenshotLimit ?? attempt.settings.violationLimit,
    serverNow: new Date().toISOString(),
    answers: attempt.answers || Array(attempt.questions.length).fill(null),
    draftVersion: attempt.draftVersion || 0,
  };
}
export async function startAttempt(testId, payload, ip) {
  const test = await findTest(testId);
  requireAvailable(test);
  secret();
  const browserKey = string(payload.browserKey, 'Brauzer kaliti', 100);
  if (!/^[a-f0-9-]{32,100}$/i.test(browserKey)) fail('Brauzer kaliti yaroqsiz. Sahifani yangilang.');
  await limit('start-client', ip + '|' + browserKey, 20);
  const who = await identity(payload, test),
    now = Date.now();
  const attempts = await attemptsRepo.listForIdentity(who.key);
  let active = attempts.find(
    (a) => !a.finished && a.expires > now && (!a.deadline || Date.parse(a.deadline) > now)
  );
  if (active && (await resultsRepo.find(active.id.split('/').at(-1)))) {
    await attemptsRepo.update(active.id, (current) => ({ ...current, finished: true }));
    active = null;
  }
  if (active) {
    if (active.ownerHash !== hash(browserKey))
      fail("Bu urinish boshqa brauzerda boshlangan. O'sha brauzerda davom eting.", 409);
    return { value: attemptView(await attemptsRepo.find(active.id)), status: 200 };
  }
  await requireOrigin(test, 'online');
  const oldResults =
    currentAccess()?.role === 'school_student'
      ? []
      : (await resultsRepo.list(true)).filter(
          (r) =>
            currentAccess()?.role !== 'school_student' &&
            !attempts.some((a) => a.id === r.attemptId) &&
            r.testId === test.id &&
            (r.classId === who.classId || norm(r.grade) === norm(who.grade)) &&
            norm(r.surname + ' ' + r.name) === norm(who.surname + ' ' + who.name)
        );
  const grant = await retakesRepo.find(who.key);
  if (attempts.length + oldResults.length >= test.settings.maxAttempts + (grant?.extra || 0))
    fail("Topshirish limiti tugagan. O'qituvchingizdan ruxsat so'rang.", 403);
  const id = who.key + '/' + hash(who.key + ':' + attempts.length).slice(0, 40);
  const deadline = Math.min(
    test.settings.timeLimitMin ? now + test.settings.timeLimitMin * 60000 : Infinity,
    test.schedule.end ? Date.parse(test.schedule.end) : Infinity
  );
  const selected = await prepareAttemptQuestions(test, id);
  const attempt = {
    id,
    ...(currentAccess()?.schoolId ? { schoolId: currentAccess().schoolId } : {}),
    identity: who,
    testId: test.id,
    title: test.title,
    ...(test.subject ? { subject: test.subject } : {}),
    ...(test.origin ? { origin: test.origin } : {}),
    revision: test.updated,
    ...selected,
    settings: structuredClone(test.settings),
    scoringPolicy: scoringPolicy(test.questions, test.settings.scoringMode, test.testType),
    started: new Date(now).toISOString(),
    deadline: Number.isFinite(deadline) ? new Date(deadline).toISOString() : null,
    expires: Number.isFinite(deadline) ? deadline : now + 24 * 3600000,
    tokenExpires: (Number.isFinite(deadline) ? deadline : now + 86400000) + 7 * 86400000,
    finished: false,
    ownerHash: hash(browserKey),
    answers: Array(selected.questions.length).fill(null),
    draftVersion: 0,
  };
  if (!(await attemptsRepo.create(attempt))) {
    const existing = await attemptsRepo.find(id);
    if (existing.ownerHash !== hash(browserKey)) fail('Urinish boshqa brauzerga tegishli.', 409);
    if (existing.finished) fail('Bu urinish yakunlangan. Sahifani yangilang.', 409);
    return { value: attemptView(existing), status: 200 };
  }
  return { value: attemptView(await attemptsRepo.find(id)), status: 201 };
}
