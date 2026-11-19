// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view0(scope) {
  return (
    <div className={'grid gap-4 sm:grid-cols-3'}>
      {
        <div
          className={
            'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Jami baza'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.totalBankQuestions}
              {' savol'}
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
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Saqlangan testlar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.tests.length}
              {' ta'}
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
          {<p className={'text-xs font-medium text-slate-500 dark:text-slate-400'}>{'Faol testlar'}</p>}
          {
            <p className={'mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {scope.tests.filter((t) => t.active).length}
              {' ta'}
            </p>
          }
        </div>
      }
    </div>
  );
}
