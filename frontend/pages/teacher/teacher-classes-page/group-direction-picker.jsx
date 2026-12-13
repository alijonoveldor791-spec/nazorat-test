// Guruhga mavjud yo'nalishni tanlaydi yoki yangi yo'nalishni katalogga qo'shadi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { directionOptions } from '../../../lib/direction-options.js';
const FIELD_CLASS =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white';
export function GroupDirectionPicker({ scope }) {
  const options = directionOptions([scope.formDirection, ...scope.directions]);
  return (
    <div className="space-y-3">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Yo'nalish</span>
        <select
          required
          value={scope.formDirection}
          disabled={scope.directionBusy || scope.saving}
          onChange={(event) => scope.setFormDirection(event.target.value)}
          className={FIELD_CLASS}
        >
          <option value="">Yo'nalishni tanlang</option>
          {options.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {!scope.newDirectionOpen ? (
        <button
          type="button"
          className="text-sm font-medium text-blue-600 dark:text-blue-400"
          disabled={scope.saving}
          onClick={() => scope.setNewDirectionOpen(true)}
        >
          + Yangi yo'nalish qo'shish
        </button>
      ) : (
        <div className="space-y-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Yangi yo'nalish nomi
            </span>
            <input
              type="text"
              maxLength={100}
              value={scope.newDirectionName}
              disabled={scope.directionBusy}
              onChange={(event) => scope.setNewDirectionName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  if (!scope.directionBusy) scope.handleAddDirection();
                }
              }}
              placeholder="Masalan: Matematika - Fizika"
              className={FIELD_CLASS}
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <ActionButton
              loadingLabel={"Qo'shilmoqda..."}
              type="button"
              disabled={scope.directionBusy || !scope.newDirectionName.trim()}
              onClick={scope.handleAddDirection}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white disabled:opacity-50"
            >
              {scope.directionBusy ? "Qo'shilmoqda..." : "Qo'shish"}
            </ActionButton>
            <button
              type="button"
              disabled={scope.directionBusy}
              onClick={() => scope.setNewDirectionOpen(false)}
              className="text-sm text-slate-600 dark:text-slate-300"
            >
              Bekor qilish
            </button>
          </div>
        </div>
      )}
      {!options.length && (
        <p className="text-xs text-slate-500 dark:text-slate-400">Avval yangi yo'nalish qo'shing.</p>
      )}
    </div>
  );
}
