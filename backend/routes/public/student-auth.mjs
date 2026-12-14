// O'quvchi hisoblari va Google kirishi uchun admin vakolatisiz HTTP yo'llari.
import { route } from '../../lib/route.mjs';
import { requireStudentOrigin } from '../../lib/student-cookie.mjs';
import { googleConfigured } from '../../lib/google-identity.mjs';
import { studentSession, studentView, closeStudentSession } from '../../services/student-session-service.mjs';
import {
  registerStudent,
  loginStudent,
  saveStudentPassword,
} from '../../services/student-account-service.mjs';
import { startStudentGoogle, finishStudentGoogle } from '../../services/student-google-service.mjs';
const post = (path, action) =>
  route('POST', '/student-auth/' + path, async ({ request, body, ip }) => {
    requireStudentOrigin(request);
    return action(request, await body(), ip);
  });
export const routes = [
  route('GET', '/student-auth/config', () => ({ googleEnabled: googleConfigured() })),
  route('GET', '/student-auth/session', async ({ request }) => ({
    student: studentView((await studentSession(request)).account),
  })),
  post('register', registerStudent),
  post('login', loginStudent),
  post('password', saveStudentPassword),
  route('POST', '/student-auth/logout', ({ request }) => {
    requireStudentOrigin(request);
    return closeStudentSession(request);
  }),
  route('GET', '/student-auth/google/start', ({ request, ip }) => startStudentGoogle(request, ip)),
  route('GET', '/student-auth/google/callback', ({ request, url, ip }) =>
    finishStudentGoogle(request, url, ip)
  ),
];
