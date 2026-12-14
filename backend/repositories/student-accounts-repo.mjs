// O'quvchi hisoblari, login rezervlari va bir martalik Google holatini saqlaydi.
import * as blobs from './blob-store.mjs';
import { fail } from '../lib/http.mjs';
export const find = (id) => blobs.get('student-accounts', id);
export const create = (row) => blobs.create('student-accounts', row.id, row);
export const update = (id, change) => blobs.update('student-accounts', id, change);
export const loginOwner = (login) => blobs.get('student-logins', login);
export async function reserveLogin(login, id) {
  if (!(await blobs.create('student-logins', login, { id })) && (await loginOwner(login))?.id !== id)
    fail('Login band. Boshqa login tanlang.', 409);
}
export const saveGoogleState = (id, value) => blobs.put('student-google-state', id, value);
export async function consumeGoogleState(id, binding) {
  let consumed;
  await blobs.update('student-google-state', id, (row) => {
    if (!row || row.used || row.expires <= Date.now() || row.binding !== binding)
      fail("Google kirish so'rovi eskirgan. Qayta urinib ko'ring.", 401);
    consumed = row;
    return { used: true, expires: row.expires };
  });
  return consumed;
}
