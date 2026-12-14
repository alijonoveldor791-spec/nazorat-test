// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './legacy-tests-page/part-0.jsx';
import { createElement } from 'react';
import { StudentAccountGate } from '../../components/student/student-account-gate.jsx';
export function LegacyTestsPage() {
  return createElement(StudentAccountGate, null, createElement(LegacyTestsContent));
}
function LegacyTestsContent() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
