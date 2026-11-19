// Mavjud fanni tanlash yoki yangi fan nomini kiritish maydoni.
import { useState, useId } from 'react';
import { subjectKey } from '../../lib/subject-options.js';
export function SubjectPicker({ options, value, onChange }) {
  const fieldId = useId();
  const [adding, setAdding] = useState(false);
  const existing = options.find((label) => subjectKey(label) === subjectKey(value));
  const isNew = adding || Boolean(value && !existing);
  const style =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950';
  return (
    <div className="space-y-2">
      <label htmlFor={fieldId} className="block space-y-1.5">
        <span className="text-sm font-medium">Fan</span>
        <select
          aria-label="Fan"
          id={fieldId}
          className={style}
          required={!isNew}
          value={isNew ? '__new__' : existing || ''}
          onChange={(event) => {
            const next = event.target.value;
            setAdding(next === '__new__');
            onChange(next === '__new__' ? '' : next);
          }}
        >
          <option value="">Fanni tanlang</option>
          {options.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
          <option value="__new__">+ Yangi fan qo'shish</option>
        </select>
      </label>
      {isNew && (
        <label className="block space-y-1.5">
          <span className="text-xs">Yangi fan nomi</span>
          <input
            className={style}
            required
            maxLength={100}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Masalan: Algebra"
          />
        </label>
      )}
    </div>
  );
}
