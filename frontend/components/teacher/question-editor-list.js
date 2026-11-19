// Sahifaning holati va ko'rinish qismlarini birlashtiradi.
import { usePart0 } from './question-editor-list/part-0.jsx';
export function QuestionEditorList({ questions, onChange, allowAdd = true, selectionSet, onToggleSelect }) {
  const scope = {};
  let result;
  scope.questions = questions;
  scope.onChange = onChange;
  scope.allowAdd = allowAdd;
  scope.selectionSet = selectionSet;
  scope.onToggleSelect = onToggleSelect;
  result = usePart0(scope);
  if (result?.done) return result.value;
}
