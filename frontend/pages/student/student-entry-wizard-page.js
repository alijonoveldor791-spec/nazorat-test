// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './student-entry-wizard-page/part-0.js';
import { usePart1 } from './student-entry-wizard-page/part-1.jsx';
import { createElement } from 'react';
import { StudentAccountGate } from '../../components/student/student-account-gate.jsx';
export function StudentEntryWizardPage() {
  return createElement(StudentAccountGate, null, createElement(StudentEntryContent));
}
function StudentEntryContent() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
}
