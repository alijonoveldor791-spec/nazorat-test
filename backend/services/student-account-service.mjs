// O'quvchi ro'yxatdan o'tishi, parolli kirish va Google hisobiga parol qo'yish.
import { randomUUID } from 'node:crypto';
import * as accounts from '../repositories/student-accounts-repo.mjs';
import { passwordHash, passwordMatches } from '../lib/password.mjs';
import { requirePassword } from '../lib/password-policy.mjs';
import { string } from '../lib/validate.mjs';
import { hash } from '../lib/identity.mjs';
import { fail, json } from '../lib/http.mjs';
import { limit } from '../lib/rate-limit.mjs';
import { studentSession, openStudentSession, studentView } from './student-session-service.mjs';
function studentLogin(value) {
  const login = string(value, 'Login', 60).toLowerCase();
  if (!/^[a-z0-9][a-z0-9._-]{2,59}$/.test(login))
    fail("Login 3-60 ta lotin harfi, raqam, nuqta, defis yoki pastki chiziqdan iborat bo'lsin.");
  return login;
}
export async function registerStudent(request, d, ip) {
  await limit('student-register', ip, 10, 3600000);
  if (d.role !== undefined || d.schoolId !== undefined) fail('Rolni tanlash mumkin emas.', 403);
  const login = studentLogin(d.login);
  const row = {
    id: hash('student-local:' + login),
    login,
    name: string(d.name, 'Ism', 60),
    surname: string(d.surname, 'Familiya', 60),
    password: await passwordHash(requirePassword(d.password)),
    active: true,
    version: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await accounts.reserveLogin(login, row.id);
  if (!(await accounts.create(row))) fail('Login band. Boshqa login tanlang.', 409);
  return json({ student: studentView(row) }, 201, { 'Set-Cookie': await openStudentSession(request, row) });
}
export async function loginStudent(request, d, ip) {
  await limit('student-login-ip', ip, 20, 15 * 60000);
  const login = studentLogin(d.login);
  await limit('student-login-name', login, 30, 15 * 60000);
  requirePassword(d.password);
  const owner = await accounts.loginOwner(login);
  const row = owner ? await accounts.find(owner.id) : null;
  if (!row?.active || !(await passwordMatches(d.password, row.password)))
    fail("Login yoki parol noto'g'ri.", 401);
  return json({ student: studentView(row) }, 200, { 'Set-Cookie': await openStudentSession(request, row) });
}
export async function saveStudentPassword(request, d, ip) {
  const { account } = await studentSession(request);
  await limit('student-password', ip, 10, 15 * 60000);
  if (account.password && !(await passwordMatches(d.currentPassword, account.password)))
    fail("Joriy parol noto'g'ri.", 403);
  const login = account.login || studentLogin(d.login);
  const password = await passwordHash(requirePassword(d.newPassword, 'Yangi parol'));
  await accounts.reserveLogin(login, account.id);
  const row = await accounts.update(account.id, (current) => {
    if (current.version !== account.version) fail('Sessiya eskirgan. Qayta kiring.', 401);
    return { ...current, login, password, version: randomUUID() };
  });
  return json({ student: studentView(row) }, 200, { 'Set-Cookie': await openStudentSession(request, row) });
}
