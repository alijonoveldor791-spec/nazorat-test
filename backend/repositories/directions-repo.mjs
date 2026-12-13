// Maktabga tegishli yo'nalishlarni egalik va tiklash qulfi bilan saqlaydi.
import * as blobs from './blob-store.mjs';
const STORE = 'school-directions';
export const list = () => blobs.all(STORE, true);
export const find = (id) => blobs.get(STORE, id);
export const create = (row) => blobs.create(STORE, row.id, row);
export const save = (row) => blobs.put(STORE, row.id, row);
export const ownerOf = (id) => blobs.owner(STORE, id);
export const clear = () => blobs.clearStore(STORE);
