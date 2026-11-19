// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './school-management-card/part-0.jsx';
export function SchoolManagementCard({ school, counts, copied, onCopyId, onToggleStatus, onUpdated }) {
  const scope = {};
  let result;
  scope.school = school;
  scope.counts = counts;
  scope.copied = copied;
  scope.onCopyId = onCopyId;
  scope.onToggleStatus = onToggleStatus;
  scope.onUpdated = onUpdated;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
