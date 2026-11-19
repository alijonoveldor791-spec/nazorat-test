// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view0(scope) {
  return (
    <div className={'grid gap-4 sm:grid-cols-2 lg:grid-cols-5'}>
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Jami maktablar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums'}>
              {scope.stats?.totalSchools ?? '—'}
            </p>
          }
        </div>
      }
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Faol maktablar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums'}>
              {scope.stats?.activeSchools ?? '—'}
            </p>
          }
        </div>
      }
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Faol obunalar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums'}>
              {scope.stats?.activeSubscriptions ?? '—'}
            </p>
          }
        </div>
      }
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Jami testlar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums'}>
              {scope.stats?.totalTests ?? '—'}
            </p>
          }
        </div>
      }
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Urinishlar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums'}>
              {scope.stats?.totalAttempts ?? '—'}
            </p>
          }
        </div>
      }
    </div>
  );
}
