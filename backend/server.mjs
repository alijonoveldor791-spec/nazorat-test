// Public papkasidagi statik sahifalar va mavjud API uchun lokal HTTP server.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { Readable } from 'node:stream';
import { proxyIp } from './lib/proxy-ip.mjs';
import { sendStatic } from './lib/static-response.mjs';
import { router } from './router.mjs';
import { initializeLocalStorage } from './repositories/storage-provider.mjs';

try {
  process.loadEnvFile?.('.env');
} catch {
  /* .env is optional */
}

// Ushbu kirish nuqtasi faqat lokal server uchun; Netlify Functions uni import qilmaydi.
if (process.env.NETLIFY !== 'true' && process.env.NODE_ENV !== 'production') {
  process.env.NAZORAT_LOCAL_MEMORY = 'true';
}

const SELF_HOSTED = process.env.NAZORAT_SELF_HOSTED === 'true';
if (SELF_HOSTED) {
  if (!process.env.NAZORAT_LOCAL_DATA) throw new Error('NAZORAT_LOCAL_DATA majburiy.');
  for (const key of ['TOKEN_SECRET', 'ADMIN_SESSION_SECRET', 'TEST_CODE_ENCRYPTION_KEY']) {
    if (!process.env[key] || process.env[key].length < 32) throw new Error(`${key}: kamida 32 belgi kerak.`);
  }
}
if (!process.env.TOKEN_SECRET || process.env.TOKEN_SECRET.length < 32) {
  process.env.TOKEN_SECRET = randomBytes(32).toString('hex');
}

const LOCAL_STORAGE = await initializeLocalStorage(process.env.NAZORAT_LOCAL_DATA);

const PORT = Number(process.env.PORT || 3000);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) throw new Error('PORT yaroqsiz.');
const HOST = SELF_HOSTED || process.env.NAZORAT_LOCAL_DATA ? '127.0.0.1' : '0.0.0.0';
const DIST_DIR = resolve(process.cwd(), 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

function toWebRequest(req) {
  const host = req.headers.host || `localhost:${PORT}`;
  const url = new URL(req.url || '/', `http://${host}`);
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
    else if (value !== undefined) headers.set(key, value);
  }
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  return new Request(url, {
    method: req.method,
    headers,
    ...(hasBody ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
  });
}

async function sendWebResponse(res, response) {
  const headers = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  const cookies = response.headers.getSetCookie();
  if (cookies.length) headers['set-cookie'] = cookies;
  res.writeHead(response.status, headers);
  if (!response.body) {
    res.end();
    return;
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  res.end(buffer);
}

async function serveDist(pathname, req, res) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(pathname.split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }
  const relativePath = cleanPath.replace(/^\/+/, '');
  let target = resolve(DIST_DIR, relativePath || 'index.html');
  if (target !== DIST_DIR && !target.startsWith(DIST_DIR + sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  try {
    let info = await stat(target);
    if (info.isDirectory()) {
      target = resolve(target, 'index.html');
      info = await stat(target);
    }
    const contentType = MIME_TYPES[extname(target).toLowerCase()] || 'application/octet-stream';
    await sendStatic(req, res, target, info, contentType);
  } catch {
    try {
      if (extname(target)) throw new Error('Sahifa topilmadi.');
      const htmlTarget = target + '.html';
      await sendStatic(req, res, htmlTarget, await stat(htmlTarget), 'text/html; charset=utf-8');
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    }
  }
}

const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
  );
  try {
    const pathname = (req.url || '/').split('?')[0];
    if (pathname.startsWith('/api/') || pathname.startsWith('/.netlify/functions/api')) {
      const remote = req.socket?.remoteAddress || '127.0.0.1';
      const ip = proxyIp(remote, req.headers, SELF_HOSTED, process.env.NAZORAT_PROXY);
      const response = await router(toWebRequest(req), { ip });
      await sendWebResponse(res, response);
      return;
    }
    await serveDist(pathname, req, res);
  } catch (error) {
    console.error('Server error:', error);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Nazorat: http://localhost:${PORT} (public va API)`);
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () =>
    server.close(async () => {
      await LOCAL_STORAGE?.close();
    })
  );
}
