// Faqat loopbackdagi ishonchli tunnel qo'shgan mijoz IP manzilini tanlaydi.
import { isIP } from 'node:net';

export function proxyIp(remote, headers, selfHosted, provider) {
  if (!selfHosted || !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(remote)) return remote;
  let value;
  if (provider === 'cloudflare') value = headers['cf-connecting-ip'];
  if (provider === 'ngrok' && typeof headers['x-forwarded-for'] === 'string') {
    value = headers['x-forwarded-for'].split(',').at(-1).trim();
  }
  return typeof value === 'string' && isIP(value) ? value : remote;
}
