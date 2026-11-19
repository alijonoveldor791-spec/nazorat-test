// Ruxsatdan o'tgan kolleksiya javoblarini ixtiyoriy sahifalarga ajratadi.
import { fail } from './http.mjs';
const COLLECTIONS = new Set([
  '/admin/topics',
  '/admin/tests',
  '/admin/classes',
  '/admin/shared-tests',
  '/admin/backup-archives',
  '/super-admin/schools',
  '/super-admin/shared-tests',
  '/super-admin/bank-policies',
  '/classes',
  '/tests',
]);
export function collectionPage(value, route, url) {
  if (!COLLECTIONS.has(route) || !url.searchParams.has('page')) return value;
  const requested = Number(url.searchParams.get('page'));
  const pageSize = Number(url.searchParams.get('pageSize') || 20);
  if (
    !Number.isSafeInteger(requested) ||
    requested < 1 ||
    !Number.isSafeInteger(pageSize) ||
    pageSize < 1 ||
    pageSize > 100
  )
    fail('Sahifa parametrlari yaroqsiz.', 400);
  if (!Array.isArray(value)) return value;
  const total = value.length,
    pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requested, pages);
  return { items: value.slice((page - 1) * pageSize, page * pageSize), page, pageSize, pages, total };
}
