// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { sectionMap } from '../section-map.jsx';
export function view7(scope) {
  return (
    <div
      className={
        'sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div
          className={'flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800'}
        >
          {<h2 className={'text-sm font-semibold text-slate-900 dark:text-white'}>{'Savollar xaritasi'}</h2>}
          {
            <span className={'font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400'}>
              {scope.answeredCount}
              {' / '}
              {scope.state.questions.length}
            </span>
          }
        </div>
      }
      {sectionMap(scope)}
      {
        <div
          className={
            'mt-5 space-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400'
          }
        >
          {<p>{'Klaviatura: 1\u20136 yoki A\u2013F variant, \u2190 / \u2192 savol'}</p>}
          {
            <p
              aria-live={'polite'}
            >{`Qoidabuzarlik: ${scope.state.violationCount || 0}/${scope.state.violationLimit ?? '—'}`}</p>
          }
        </div>
      }
    </div>
  );
}
