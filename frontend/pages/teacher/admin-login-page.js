// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './admin-login-page/part-0.jsx';
export function AdminLoginPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
