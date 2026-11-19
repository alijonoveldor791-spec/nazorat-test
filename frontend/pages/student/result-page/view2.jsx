// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { resultScore } from '../../../lib/format.js';
export function view2(scope) {
  return (
    <div className={'mt-6 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-slate-800'}>
      {
        <div className={'rounded-xl bg-slate-50 p-4 dark:bg-slate-950'}>
          {<p className={'text-xs text-slate-500 dark:text-slate-400'}>{'Umumiy ball'}</p>}
          {
            <p className={'mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {resultScore(scope.result)}
            </p>
          }
        </div>
      }
      {
        <div className={'rounded-xl bg-slate-50 p-4 dark:bg-slate-950'}>
          {<p className={'text-xs text-slate-500 dark:text-slate-400'}>{"Foiz ko'rsatkichi"}</p>}
          {
            <p className={'mt-1 font-mono text-2xl font-bold tabular-nums text-blue-600 dark:text-blue-400'}>
              {scope.percent}
              {'%'}
            </p>
          }
        </div>
      }
      {
        <div className={'rounded-xl bg-slate-50 p-4 dark:bg-slate-950'}>
          {<p className={'text-xs text-slate-500 dark:text-slate-400'}>{"To'g'ri / Xato"}</p>}
          {
            <p className={'mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {<span className={'text-emerald-600 dark:text-emerald-400'}>{scope.correct}</span>}
              {' /'} {<span className={'text-red-600 dark:text-red-400'}>{scope.wrong}</span>}
            </p>
          }
        </div>
      }
    </div>
  );
}
