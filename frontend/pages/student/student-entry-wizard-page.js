// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './student-entry-wizard-page/part-0.js';
import { usePart1 } from './student-entry-wizard-page/part-1.jsx';
export function StudentEntryWizardPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
}
