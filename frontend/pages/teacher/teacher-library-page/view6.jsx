// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view5 } from './view5.jsx';
export function view6(scope, t, amt) {
  return (
    <div
      key={t.id}
      className={
        'rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 dark:border-slate-800 dark:bg-slate-950/60'
      }
    >
      {
        <div className={'flex items-start justify-between gap-2'}>
          {
            <div className={'min-w-0'}>
              {<p className={'font-medium text-sm text-slate-900 truncate dark:text-white'}>{t.name}</p>}
              {
                <p className={'text-xs text-slate-500 dark:text-slate-400'}>
                  {t.quarter}
                  {'-chorak \u00B7 Mavjud: '}
                  {t.count}
                  {' savol'}
                </p>
              }
            </div>
          }
          {
            <button
              type={'button'}
              onClick={() => scope.handleUnselectTopic(t.id)}
              className={'text-xs font-medium text-red-600 hover:underline shrink-0 dark:text-red-400'}
            >
              {'Olish'}
            </button>
          }
        </div>
      }
      {
        <div className={'flex items-center justify-between gap-2 text-xs'}>
          {<span className={'text-slate-600 dark:text-slate-300'}>{'Savollar soni:'}</span>}
          {view5(scope, t, amt)}
        </div>
      }
    </div>
  );
}
