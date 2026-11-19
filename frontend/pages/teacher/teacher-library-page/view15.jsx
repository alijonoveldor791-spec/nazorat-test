// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view15(scope) {
  return (
    <form id={'new-topic-form'} onSubmit={scope.handleCreateTopic} className={'space-y-4'}>
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Sinf'}</span>}
          {
            <input
              type={'text'}
              required={true}
              maxLength={60}
              value={scope.ntGrade}
              onChange={(e) => scope.setNtGrade(e.target.value)}
              placeholder={'7'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Fan'}</span>}
          {
            <input
              type={'text'}
              required={true}
              maxLength={100}
              value={scope.ntSubject}
              onChange={(e) => scope.setNtSubject(e.target.value)}
              placeholder={'Algebra'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Chorak'}</span>}
          {
            <select
              value={scope.ntQuarter}
              onChange={(e) => scope.setNtQuarter(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            >
              {[1, 2, 3, 4].map((q) => (
                <option key={q} value={q}>
                  {q}
                  {'-chorak'}
                </option>
              ))}
            </select>
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Mavzu nomi'}</span>}
          {
            <input
              type={'text'}
              required={true}
              maxLength={160}
              value={scope.ntName}
              onChange={(e) => scope.setNtName(e.target.value)}
              placeholder={'Kvadrat tenglamalar'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
    </form>
  );
}
