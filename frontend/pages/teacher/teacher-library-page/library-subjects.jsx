// Mavjud fanlar orasida o'tish va tanlangan fan ichida mavzu qo'shishni boshqaradi.
import { subjectOptions } from '../../../lib/subject-options.js';
export function LibrarySubjects({ scope, value, onChange }) {
  const subjects = subjectOptions(scope.topics, scope.tests);
  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-3"
      aria-label="Fanlar"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Fan bo'yicha saralash</span>
          <select
            aria-label="Baza fani"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="">Barcha fanlar</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => {
              scope.setNtSubject(value);
              scope.setNewTopicOpen(true);
            }}
          >
            {value ? `${value}: mavzu qo'shish` : "Fan yoki mavzu qo'shish"}
          </button>
        </div>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {value
          ? `${value} faniga tegishli mavzular va testlar saralangan.`
          : "Mavjud fanni tanlang. Yangi fan birinchi mavzu saqlanganda ro'yxatga qo'shiladi."}
      </p>
    </section>
  );
}
