// O'quvchi HttpOnly cookie va bir manbali so'rov qoidalari.
import { env } from './env.mjs';
import { fail } from './http.mjs';
export function cookieValue(request, name) {
  return (
    request.headers
      .get('cookie')
      ?.split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(name + '='))
      ?.slice(name.length + 1) || ''
  );
}
export function studentCookie(request, name, value, maxAge) {
  const url = new URL(request.url);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  return (
    `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}` +
    (url.protocol === 'https:' || !local ? '; Secure' : '')
  );
}
export function requireStudentOrigin(request) {
  const origin = request.headers.get('origin');
  const allowed = new Set([new URL(request.url).origin]);
  if (env('GOOGLE_REDIRECT_URI')) allowed.add(new URL(env('GOOGLE_REDIRECT_URI')).origin);
  if (!origin || !allowed.has(origin)) fail("So'rov manbasi mos emas. Sahifani yangilang.", 403);
}
