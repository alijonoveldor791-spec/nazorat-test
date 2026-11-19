// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './super-admin-bank-page/part-0.js';
import { usePart1 } from './super-admin-bank-page/part-1.jsx';
export function SuperAdminBankPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
}
