// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view9(scope, i, t, qCount, own) {
  return (
    <div>
      {
        <div className={'flex items-center gap-2 text-xs'}>
          {
            <span className={'font-mono text-slate-400'}>
              {String((scope.currentSavedPage - 1) * scope.testPageSize + i + 1).padStart(2, '0')}
              {'.'}
            </span>
          }
          {
            <span
              className={`font-semibold ${t.active ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}
            >
              {t.active ? 'Faol' : 'Qoralama'}
            </span>
          }
          {t.testCode?.value && (
            <span className={'font-mono text-slate-700 dark:text-slate-200'}>
              {'\u00B7 Kod: '}
              {t.testCode.value}
            </span>
          )}
        </div>
      }
      {<h3 className={'mt-1 font-display text-base font-bold text-slate-900 dark:text-white'}>{t.title}</h3>}
      {
        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
          {qCount}
          {' savol \u00B7'} {t.libraryQuarters?.length ? `${t.libraryQuarters.join(', ')}-chorak · ` : ''}
          {t.composition?.topics?.map((v) => `${v.name} (${v.count})`).join(', ') ||
            (own ? 'Maktab testi' : 'Umumiy bank nusxasi')}
        </p>
      }
    </div>
  );
}
