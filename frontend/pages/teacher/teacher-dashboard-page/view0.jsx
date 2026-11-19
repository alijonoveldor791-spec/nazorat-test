// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { CheckCircle2, ClipboardList, TrendingUp, Users } from '../../../components/icons.js';
export function view0(scope) {
  return (
    <div className={'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'}>
      {
        <article
          className={
            'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <div className={'flex items-center justify-between text-slate-500 dark:text-slate-400'}>
              {
                <span className={'text-xs font-medium uppercase tracking-wider'}>
                  {'Bugungi topshirishlar'}
                </span>
              }
              {<TrendingUp className={'h-4 w-4 text-blue-600 dark:text-blue-400'} />}
            </div>
          }
          {
            <p className={'mt-3 font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.loading ? '—' : scope.metrics.todayCount}
            </p>
          }
          {<p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>{"Toshkent vaqti bo'yicha"}</p>}
        </article>
      }
      {
        <article
          className={
            'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <div className={'flex items-center justify-between text-slate-500 dark:text-slate-400'}>
              {<span className={'text-xs font-medium uppercase tracking-wider'}>{'Faol testlar'}</span>}
              {<ClipboardList className={'h-4 w-4 text-emerald-600 dark:text-emerald-400'} />}
            </div>
          }
          {
            <p className={'mt-3 font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.loading ? '—' : scope.metrics.activeTestsCount}
            </p>
          }
          {
            <p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>
              {'Jami '}
              {scope.tests.length}
              {' ta testdan'}
            </p>
          }
        </article>
      }
      {
        <article
          className={
            'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <div className={'flex items-center justify-between text-slate-500 dark:text-slate-400'}>
              {
                <span className={'text-xs font-medium uppercase tracking-wider'}>
                  {'Sinflar va guruhlar'}
                </span>
              }
              {<Users className={'h-4 w-4 text-indigo-600 dark:text-indigo-400'} />}
            </div>
          }
          {
            <p className={'mt-3 font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.loading ? '—' : scope.metrics.classesCount}
            </p>
          }
          {<p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>{"Joriy maktab bo'yicha"}</p>}
        </article>
      }
      {
        <article
          className={
            'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <div className={'flex items-center justify-between text-slate-500 dark:text-slate-400'}>
              {<span className={'text-xs font-medium uppercase tracking-wider'}>{"O'rtacha natija"}</span>}
              {<CheckCircle2 className={'h-4 w-4 text-amber-600 dark:text-amber-400'} />}
            </div>
          }
          {
            <p className={'mt-3 font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.loading || scope.metrics.avg === null ? '—' : `${scope.metrics.avg}%`}
            </p>
          }
          {
            <p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>
              {"Barcha topshirishlar bo'yicha"}
            </p>
          }
        </article>
      }
    </div>
  );
}
