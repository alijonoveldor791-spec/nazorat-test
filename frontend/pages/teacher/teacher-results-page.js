// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './teacher-results-page/part-0.js';
import { usePart1 } from './teacher-results-page/part-1.js';
import { useResultSelection } from './teacher-results-page/use-result-selection.js';
export function TeacherResultsPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  useResultSelection(scope);
  result = usePart1(scope);
  if (result?.done) return result.value;
}
