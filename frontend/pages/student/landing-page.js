// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './landing-page/part-0.jsx';
export function LandingPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
