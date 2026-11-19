// Eski massiv shartnomasini saqlab, katta kolleksiyalarni kichik API sahifalarida yuklaydi.
const COLLECTIONS = new Set([
  'admin/topics',
  'admin/tests',
  'admin/classes',
  'admin/shared-tests',
  'admin/backup-archives',
  'super-admin/schools',
  'super-admin/shared-tests',
  'super-admin/bank-policies',
]);
export function isPagedCollection(path, options) {
  const [name, query = ''] = path.replace(/^\/+/, '').split('?');
  return (
    (!options.method || options.method === 'GET') &&
    COLLECTIONS.has(name) &&
    !new URLSearchParams(query).has('page')
  );
}
export async function loadCollectionPages(path, options, request) {
  const [name, query = ''] = path.split('?');
  const params = new URLSearchParams(query);
  params.set('pageSize', '50');
  const items = [];
  for (let page = 1; ; page++) {
    if (options.signal?.aborted) throw new DOMException('Bekor qilindi', 'AbortError');
    params.set('page', String(page));
    const result = await request(`${name}?${params}`, options);
    if (Array.isArray(result)) return result;
    if (!Array.isArray(result.items) || !Number.isSafeInteger(result.pages) || result.page !== page)
      throw new Error('Server sahifa javobi yaroqsiz.');
    items.push(...result.items);
    if (page >= result.pages) return items;
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}
