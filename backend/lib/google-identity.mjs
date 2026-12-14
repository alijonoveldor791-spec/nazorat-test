// Google authorization-code javobidagi imzo, auditoriya va nonce'ni tekshiradi.
import { createPublicKey, verify as verifySignature } from 'node:crypto';
import { env } from './env.mjs';
import { fail } from './http.mjs';
export function googleConfigured() {
  return Boolean(env('GOOGLE_CLIENT_ID') && env('GOOGLE_CLIENT_SECRET') && env('GOOGLE_REDIRECT_URI'));
}
export function googleConfig() {
  if (!googleConfigured()) fail('Google orqali kirish hali sozlanmagan. Login va parol orqali kiring.', 503);
  const redirect = new URL(env('GOOGLE_REDIRECT_URI'));
  if (
    (redirect.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(redirect.hostname)) ||
    redirect.pathname !== '/api/student-auth/google/callback' ||
    redirect.search ||
    redirect.hash
  )
    fail("Google qaytish manzili serverda noto'g'ri sozlangan.", 503);
  return {
    clientId: env('GOOGLE_CLIENT_ID'),
    clientSecret: env('GOOGLE_CLIENT_SECRET'),
    redirect: redirect.href,
  };
}
async function googleJson(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(10000) });
  if (!response.ok) fail("Google kirishini tekshirib bo'lmadi. Qayta urinib ko'ring.", 401);
  return response.json();
}
export async function googleIdentity(code, state) {
  const config = googleConfig();
  const result = await googleJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.redirect,
      grant_type: 'authorization_code',
      code_verifier: state.verifier,
    }),
  });
  const parts = typeof result.id_token === 'string' ? result.id_token.split('.') : [];
  if (parts.length !== 3) fail('Google javobi yaroqsiz.', 401);
  let header, claim;
  try {
    header = JSON.parse(Buffer.from(parts[0], 'base64url'));
    claim = JSON.parse(Buffer.from(parts[1], 'base64url'));
  } catch {
    fail('Google javobi yaroqsiz.', 401);
  }
  const { keys } = await googleJson('https://www.googleapis.com/oauth2/v3/certs');
  const jwk = keys?.find((key) => key.kid === header.kid && key.kty === 'RSA');
  if (
    header.alg !== 'RS256' ||
    !jwk ||
    !verifySignature(
      'RSA-SHA256',
      Buffer.from(parts[0] + '.' + parts[1]),
      createPublicKey({ key: jwk, format: 'jwk' }),
      Buffer.from(parts[2], 'base64url')
    )
  )
    fail('Google imzosi yaroqsiz.', 401);
  const now = Date.now() / 1000;
  if (
    !['https://accounts.google.com', 'accounts.google.com'].includes(claim.iss) ||
    claim.aud !== config.clientId ||
    (claim.azp && claim.azp !== config.clientId) ||
    !Number.isFinite(claim.exp) ||
    claim.exp <= now ||
    !Number.isFinite(claim.iat) ||
    claim.iat > now + 60 ||
    claim.nonce !== state.nonce ||
    typeof claim.sub !== 'string' ||
    !/^[a-zA-Z0-9_-]{1,255}$/.test(claim.sub) ||
    claim.email_verified !== true
  )
    fail("Google hisobini tasdiqlab bo'lmadi.", 401);
  return claim;
}
