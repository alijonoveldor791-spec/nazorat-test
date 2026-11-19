// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view5(scope) {
  return (
    <div className={'flex flex-wrap gap-5 pt-1'}>
      {
        <label
          className={
            'inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-200'
          }
        >
          {
            <input
              type={'checkbox'}
              checked={scope.shuffleQuestions}
              onChange={(e) => scope.setShuffleQuestions(e.target.checked)}
              className={'h-4 w-4 rounded border-slate-300 text-blue-600'}
            />
          }
          {<span>{'Savollarni aralashtirish'}</span>}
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
              checked={scope.shuffleOptions}
              onChange={(e) => scope.setShuffleOptions(e.target.checked)}
              className={'h-4 w-4 rounded border-slate-300 text-blue-600'}
            />
          }
          {<span>{'Variantlarni aralashtirish'}</span>}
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
              checked={scope.showAnswers}
              onChange={(e) => scope.setShowAnswers(e.target.checked)}
              className={'h-4 w-4 rounded border-slate-300 text-blue-600'}
            />
          }
          {<span>{"Yakunlangach to'g'ri javoblarni ko'rsatish"}</span>}
        </label>
      }
    </div>
  );
}
