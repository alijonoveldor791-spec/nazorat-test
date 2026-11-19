// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view6 } from './view6.jsx';
export function view7(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          {
            <div>
              {
                <h2 className={'font-display text-lg font-semibold text-slate-900 dark:text-white'}>
                  {'Word (.doc / .docx) orqali import'}
                </h2>
              }
              {
                <p className={'text-xs text-slate-500 dark:text-slate-400'}>
                  {'Formulalar, jadvallar va rasmlar serverda xavfsiz tahlil qilinadi (maks. 4 MB).'}
                </p>
              }
            </div>
          }
          {view6(scope)}
        </div>
      }
      {scope.previewError && (
        <p
          role={'alert'}
          className={
            'rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300'
          }
        >
          {scope.previewError}
        </p>
      )}
    </section>
  );
}
