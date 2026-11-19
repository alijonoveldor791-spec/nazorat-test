// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { subjectOptions } from '../../../lib/subject-options.js';
export function view8(scope) {
  return (
    <div className={'flex flex-wrap items-center gap-2.5'}>
      <select
        aria-label="Test fani"
        value={scope.subjectFilter}
        onChange={(e) => {
          scope.setSubjectFilter(e.target.value);
          scope.setTestPage(1);
        }}
        className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
      >
        <option value="">Barcha fanlar</option>
        {subjectOptions(scope.topics, scope.tests).map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      {
        <input
          type={'search'}
          value={scope.testQuery}
          onChange={(e) => {
            scope.setTestQuery(e.target.value);
            scope.setTestPage(1);
          }}
          placeholder={'Test nomi yoki kodi...'}
          className={
            'rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
          }
        />
      }
      {
        <div
          className={
            'inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-950'
          }
        >
          {['Barchasi', 'Qoralama', 'Faol'].map((label, idx) => (
            <button
              key={label}
              type={'button'}
              onClick={() => {
                scope.setTestStatusTab(idx);
                scope.setTestPage(1);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${scope.testStatusTab === idx ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {label} (
              {idx === 0
                ? scope.tests.length
                : scope.tests.filter((test) => (idx === 2 ? test.active : !test.active)).length}
              )
            </button>
          ))}
        </div>
      }
    </div>
  );
}
