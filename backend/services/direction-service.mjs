// Yo'nalish katalogini eski guruh/test nomlari bilan birlashtiradi va dublikatni oldini oladi.
import * as repo from '../repositories/directions-repo.mjs';
import * as classes from '../repositories/classes-repo.mjs';
import * as tests from '../repositories/tests-repo.mjs';
import { currentAccess, requireRole } from '../lib/access-context.mjs';
import { directionKey, directionName, directionId } from '../lib/direction-name.mjs';
export async function listDirections() {
  const [registered, groups, savedTests] = await Promise.all([
    repo.list(),
    classes.list(true),
    tests.list(true),
  ]);
  const names = new Map(registered.map((row) => [directionKey(row.name), row]));
  for (const row of [...groups.filter((row) => row.kind === 'group'), ...savedTests]) {
    if (!directionKey(row.direction) || names.has(directionKey(row.direction))) continue;
    names.set(directionKey(row.direction), {
      id: directionId(row.direction, currentAccess()?.schoolId),
      name: row.direction,
    });
  }
  return [...names.values()].sort((left, right) => left.name.localeCompare(right.name, 'uz'));
}
export async function registerDirection(input) {
  requireRole(currentAccess(), ['school_admin']);
  const name = directionName(input.name);
  const existing = (await listDirections()).find((row) => directionKey(row.name) === directionKey(name));
  const row = {
    id: directionId(name, currentAccess().schoolId),
    name: existing?.name || name,
    schoolId: currentAccess().schoolId,
    createdAt: new Date().toISOString(),
  };
  await repo.create(row);
  return repo.find(row.id);
}
