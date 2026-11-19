// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './test-runner-page/part-0.js';
import { usePart1 } from './test-runner-page/part-1.js';
import { usePart2 } from './test-runner-page/part-2.js';
import { usePart3 } from './test-runner-page/part-3.js';
import { usePart4 } from './test-runner-page/part-4.jsx';
export function TestRunnerPage() {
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
