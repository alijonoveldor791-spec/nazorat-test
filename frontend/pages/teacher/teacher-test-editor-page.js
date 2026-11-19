// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './teacher-test-editor-page/part-0.js';
import { usePart1 } from './teacher-test-editor-page/part-1.js';
import { usePart2 } from './teacher-test-editor-page/part-2.js';
export function TeacherTestEditorPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
  result = usePart2(scope);
  if (result?.done) return result.value;
}
