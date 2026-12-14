// Google kirishini brauzerga bog'langan bir martalik state va PKCE bilan bajaradi.
import { randomBytes, randomUUID, createHash } from 'node:crypto';
import * as accounts from '../repositories/student-accounts-repo.mjs';
import { googleConfig, googleIdentity } from '../lib/google-identity.mjs';
import { cookieValue, studentCookie } from '../lib/student-cookie.mjs';
import { hash } from '../lib/identity.mjs';
import { fail } from '../lib/http.mjs';
import { limit } from '../lib/rate-limit.mjs';
import { openStudentSession } from './student-session-service.mjs';
const STATE_COOKIE = 'nazorat-google-state';
const random = () => randomBytes(32).toString('base64url');
function redirect(location, cookies = []) {
  const headers = new Headers({
    Location: location,
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
  });
  for (const cookie of cookies) headers.append('Set-Cookie', cookie);
  return new Response(null, { status: 302, headers });
}
export async function startStudentGoogle(request, ip) {
  await limit('student-google-start', ip, 20, 15 * 60000);
  const config = googleConfig();
  const target = new URL(
    new URL(request.url).searchParams.get('returnTo') || '/test-kirish',
    'https://local.invalid'
  );
  const allowedPaths = [
    '/test-kirish',
    '/test-kirish/',
    '/test-kirish.html',
    '/eski-testlar',
    '/eski-testlar/',
    '/eski-testlar.html',
  ];
  const destination = new URL('https://local.invalid/test-kirish');
  if (target.origin === destination.origin && allowedPaths.includes(target.pathname)) {
    destination.pathname = target.pathname;
    for (const key of ['schoolId', 'code', 'legacy']) {
      if (target.searchParams.has(key))
        destination.searchParams.set(key, target.searchParams.get(key).slice(0, 100));
    }
  }
  const state = random(),
    binding = random(),
    verifier = random(),
    nonce = random();
  await accounts.saveGoogleState(hash(state), {
    binding: hash(binding),
    verifier,
    nonce,
    expires: Date.now() + 10 * 60000,
    returnTo: destination.pathname + destination.search,
  });
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirect,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    nonce,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
    prompt: 'select_account',
  }).toString();
  return redirect(url.href, [studentCookie(request, STATE_COOKIE, binding, 600)]);
}
export async function finishStudentGoogle(request, url, ip) {
  await limit('student-google-callback', ip, 30, 15 * 60000);
  const clear = studentCookie(request, STATE_COOKIE, '', 0);
  try {
    const state = url.searchParams.get('state'),
      binding = cookieValue(request, STATE_COOKIE);
    if (!state || !/^[\w-]{43}$/.test(state) || !binding) fail('Google holati yaroqsiz.', 401);
    const saved = await accounts.consumeGoogleState(hash(state), hash(binding));
    const code = url.searchParams.get('code');
    if (url.searchParams.has('error') || !code || code.length > 4096)
      fail('Google kirishi bekor qilindi.', 401);
    const person = await googleIdentity(code, saved);
    const id = hash('student-google:' + person.sub);
    await accounts.create({
      id,
      googleSub: person.sub,
      name: String(person.given_name || person.name || '')
        .trim()
        .slice(0, 60),
      surname: String(person.family_name || '')
        .trim()
        .slice(0, 60),
      active: true,
      version: randomUUID(),
      createdAt: new Date().toISOString(),
    });
    const account = await accounts.find(id);
    if (!account?.active) fail('Hisob faol emas.', 403);
    return redirect(saved.returnTo || '/test-kirish', [clear, await openStudentSession(request, account)]);
  } catch {
    return redirect('/test-kirish?authError=google', [clear]);
  }
}
