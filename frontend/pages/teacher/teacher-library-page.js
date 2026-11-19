// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './teacher-library-page/part-0.js';
import { usePart1 } from './teacher-library-page/part-1.js';
import { usePart2 } from './teacher-library-page/part-2.js';
import { usePart3 } from './teacher-library-page/part-3.js';
import { usePart4 } from './teacher-library-page/part-4.js';
export function TeacherLibraryPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
  result = usePart2(scope);
  if (result?.done) return result.value;
  result = usePart3(scope);
  if (result?.done) return result.value;
  result = usePart4(scope);
  if (result?.done) return result.value;
}
