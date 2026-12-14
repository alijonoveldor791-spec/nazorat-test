// O'quvchi sessiyasini admin hisobidan alohida beradi va serverda bekor qiladi.
import { randomUUID } from 'node:crypto';
import * as accounts from '../repositories/student-accounts-repo.mjs';
import * as sessions from '../repositories/sessions-repo.mjs';
import { sign, verify } from '../lib/auth-token.mjs';
import { adminSessionSecret } from '../lib/env.mjs';
import { cookieValue, studentCookie } from '../lib/student-cookie.mjs';
import { fail, json } from '../lib/http.mjs';
const COOKIE_NAME = 'nazorat-student';
export const studentView = (row) => ({
  id: row.id,
  name: row.name,
  surname: row.surname,
  login: row.login || '',
  hasPassword: Boolean(row.password),
  googleLinked: Boolean(row.googleSub),
});
export async function studentSession(request) {
  const claim = verify(cookieValue(request, COOKIE_NAME), adminSessionSecret(), 'student');
  const [account, session] = await Promise.all([accounts.find(claim.id), sessions.find(claim.jti)]);
  if (
    !account?.active ||
    !session ||
    session.studentId !== account.id ||
    session.version !== account.version ||
    session.expires <= Date.now()
  )
    fail('Sessiya tugagan. Qayta kiring.', 401);
  return { account, sessionId: claim.jti };
}
export async function openStudentSession(request, account) {
  const old = cookieValue(request, COOKIE_NAME);
  if (old) {
    try {
      const claim = verify(old, adminSessionSecret(), 'student');
      await sessions.remove(claim.jti);
    } catch (error) {
      if (error.status !== 401) throw error;
    }
  }
  const jti = randomUUID(),
    exp = Date.now() + 8 * 3600000;
  await sessions.save({ id: jti, studentId: account.id, version: account.version, expires: exp });
  const token = sign({ role: 'student', id: account.id, jti, exp }, adminSessionSecret());
  return studentCookie(request, COOKIE_NAME, token, 28800);
}
export async function closeStudentSession(request) {
  try {
    await sessions.remove((await studentSession(request)).sessionId);
  } catch (error) {
    if (error.status !== 401) throw error;
  }
  return json({ ok: true }, 200, { 'Set-Cookie': studentCookie(request, COOKIE_NAME, '', 0) });
}
