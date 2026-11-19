// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './result-page/part-0.jsx';
export function ResultPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
