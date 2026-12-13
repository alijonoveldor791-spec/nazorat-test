// Worddan tahlil qilingan savollarni sinfga biriktirilmagan maktab testi sifatida saqlaydi.
import { randomUUID } from 'node:crypto';
import { object, string, questionsValid, settingsValid } from '../lib/validate.mjs';
import { validateQuestionBank } from '../lib/question-bank.mjs';
import { scoringPolicy } from '../lib/scoring-policy.mjs';
import { currentAccess } from '../lib/access-context.mjs';
import * as tests from '../repositories/tests-repo.mjs';
export async function importLibraryTest(input) {
  object(input);
  const questions = questionsValid(input.questions);
  const testType = questions.some((question) => question.section) ? 'block' : 'ordinary';
  const settings = settingsValid({ scoringMode: testType === 'block' ? 'dtm' : 'normal' });
  validateQuestionBank(questions, settings, testType);
  scoringPolicy(questions, settings.scoringMode, testType);
  const now = new Date().toISOString();
  const test = {
    id: randomUUID(),
    ...(currentAccess()?.schoolId ? { schoolId: currentAccess().schoolId } : {}),
    title: string(input.title, 'Test nomi', 100),
    subject: string(input.subject, 'Fan', 100),
    description: string(input.description ?? '', 'Izoh', 2000, false),
    questions,
    settings,
    testType,
    direction: '',
    classIds: [],
    grades: [],
    active: false,
    schedule: { start: null, end: null },
    created: now,
    createdAt: now,
    updated: now,
    origin: { type: 'school' },
  };
  await tests.create(test);
  return { id: test.id };
}
