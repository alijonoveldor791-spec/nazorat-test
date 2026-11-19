// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view0(scope) {
  return (
    <div className={'space-y-2 sm:col-span-2'}>
      {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Auditoriya turi'}</span>}
      {
        <div className={'flex flex-wrap gap-4'}>
          {
            <label
              className={
                'inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-200'
              }
            >
              {
                <input
                  type={'checkbox'}
                  checked={scope.forClass}
                  onChange={(e) => scope.setForClass(e.target.checked)}
                  className={'h-4 w-4 rounded border-slate-300 text-blue-600'}
                />
              }
              {<span>{'Sinflar'}</span>}
            </label>
          }
          {
            <label
              className={
                'inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-200'
              }
            >
              {
                <input
                  type={'checkbox'}
                  checked={scope.forGroup}
                  onChange={(e) => scope.setForGroup(e.target.checked)}
                  className={'h-4 w-4 rounded border-slate-300 text-blue-600'}
                />
              }
              {<span>{'Guruhlar'}</span>}
            </label>
          }
        </div>
      }
    </div>
  );
}
