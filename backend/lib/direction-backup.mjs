// Ixtiyoriy yo'nalish katalogini tekshiradi; eski zaxiralarda katalog talab qilinmaydi.
import { directionId, directionKey, directionName } from './direction-name.mjs';
import { fail } from './http.mjs';
export function restoreDirections(value, schoolId) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 1000) fail("Zaxiradagi yo'nalishlar yaroqsiz.");
  const keys = new Set();
  return value.map((raw) => {
    const name = directionName(raw?.name);
    const key = directionKey(name),
      id = directionId(name, schoolId);
    if (keys.has(key) || raw.id !== id || (raw.schoolId && raw.schoolId !== schoolId))
      fail("Zaxiradagi yo'nalish takrorlangan yoki boshqa maktabga tegishli.");
    keys.add(key);
    return {
      id,
      name,
      ...(schoolId ? { schoolId } : {}),
      ...(typeof raw.createdAt === 'string' && Number.isFinite(Date.parse(raw.createdAt))
        ? { createdAt: new Date(raw.createdAt).toISOString() }
        : {}),
    };
  });
}
