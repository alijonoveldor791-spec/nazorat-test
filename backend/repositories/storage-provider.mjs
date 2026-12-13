// Netlify Blobs, mustaqil server disk bazasi yoki development xotira omborini tanlaydi.
import { getStore as getPersistentStore } from '@netlify/blobs';
import { getStore as getMemoryStore } from './memory-blob-store.mjs';
import { openLocalBlobStore } from './local-blob-store.mjs';

let localStore;
export async function initializeLocalStorage(directory) {
  if (!directory || process.env.NETLIFY === 'true') return;
  if (process.env.NODE_ENV === 'production' && process.env.NAZORAT_SELF_HOSTED !== 'true') return;
  localStore = await openLocalBlobStore(directory);
  return localStore;
}

export function getStore(options) {
  if (process.env.NAZORAT_SELF_HOSTED === 'true' && process.env.NETLIFY !== 'true') {
    if (!localStore) throw new Error('Mustaqil server uchun NAZORAT_LOCAL_DATA majburiy.');
    return localStore.getStore(options);
  }
  const localOnly =
    process.env.NAZORAT_LOCAL_MEMORY === 'true' &&
    process.env.NETLIFY !== 'true' &&
    process.env.NODE_ENV !== 'production';
  if (localOnly) return localStore ? localStore.getStore(options) : getMemoryStore(options);
  return getPersistentStore(options);
}
