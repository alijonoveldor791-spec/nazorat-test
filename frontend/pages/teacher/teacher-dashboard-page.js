// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './teacher-dashboard-page/part-0.js';
import { usePart1 } from './teacher-dashboard-page/part-1.js';
export function TeacherDashboardPage() {
  const scope = {};
  let result;
  result = usePart0(scope);
  if (result?.done) return result.value;
  result = usePart1(scope);
  if (result?.done) return result.value;
}
