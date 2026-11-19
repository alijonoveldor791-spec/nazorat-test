// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view3(scope) {
  return (
    <div className={'grid gap-3 sm:grid-cols-2'}>
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium'}>{'Holat'}</span>}
          {
            <select
              value={scope.reviewStatus}
              onChange={(e) => scope.setReviewStatus(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            >
              {<option value={'approved'}>{'Tasdiqlash'}</option>}
              {<option value={'rejected'}>{'Rad etish'}</option>}
            </select>
          }
        </label>
      }
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium'}>{'Tarif IDlari (vergul bilan)'}</span>}
          {
            <input
              type={'text'}
              value={scope.reviewTariffs}
              onChange={(e) => scope.setReviewTariffs(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1 sm:col-span-2'}>
          {<span className={'text-xs font-medium'}>{'Maktab ichki IDlari (vergul bilan)'}</span>}
          {
            <textarea
              rows={2}
              value={scope.reviewSchools}
              onChange={(e) => scope.setReviewSchools(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
    </div>
  );
}
