// Statik resurslarni ETag bilan qayta tekshiradi va siqilgan nusxalarni cheklangan xotirada saqlaydi.
import { readFile } from 'node:fs/promises';
import { gzip } from 'node:zlib';
import { promisify } from 'node:util';

const compress = promisify(gzip);
const CACHE = new Map();
const MAX_CACHE_BYTES = 16 * 1024 * 1024;
let cacheBytes = 0;

export async function sendStatic(req, res, target, info, contentType) {
  const etag = `W/"${info.size.toString(16)}-${info.mtimeMs.toString(16)}"`;
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': 'no-cache',
    ETag: etag,
    Vary: 'Accept-Encoding',
  };
  if (req.headers['if-none-match']?.split(/\s*,\s*/).some((tag) => tag === etag || tag === '*')) {
    res.writeHead(304, headers);
    res.end();
    return;
  }
  let cached = CACHE.get(target);
  if (cached && cached.etag !== etag) {
    cacheBytes -= cached.bytes;
    CACHE.delete(target);
    cached = null;
  }
  if (!cached) {
    const data = await readFile(target);
    const zipped =
      data.length >= 1024 && /^(text\/|application\/(javascript|json)|image\/svg)/.test(contentType)
        ? await compress(data)
        : null;
    cached = { etag, data, zipped, bytes: data.length + (zipped?.length || 0) };
    if (cached.bytes <= MAX_CACHE_BYTES) {
      while (cacheBytes + cached.bytes > MAX_CACHE_BYTES) {
        const key = CACHE.keys().next().value;
        cacheBytes -= CACHE.get(key).bytes;
        CACHE.delete(key);
      }
      CACHE.set(target, cached);
      cacheBytes += cached.bytes;
    }
  }
  const acceptsGzip = (req.headers['accept-encoding'] || '').split(',').some((part) => {
    const [name, ...params] = part.trim().split(';');
    return name === 'gzip' && !params.some((param) => /^q=0(?:\.0*)?$/.test(param.trim()));
  });
  const data = acceptsGzip && cached.zipped ? cached.zipped : cached.data;
  if (data === cached.zipped) headers['Content-Encoding'] = 'gzip';
  headers['Content-Length'] = data.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : data);
}
