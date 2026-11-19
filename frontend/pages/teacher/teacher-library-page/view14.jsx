// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { BookOpen } from '../../../components/icons.js';
import { view13 } from './view13.jsx';
export function view14(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          {
            <div className={'flex items-center gap-2'}>
              {<BookOpen className={'h-5 w-5 text-blue-600 dark:text-blue-400'} />}
              {
                <h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>
                  {'Umumiy tayyor test banki'}
                </h2>
              }
            </div>
          }
          {scope.bankAccess.permissions?.view && (
            <input
              type={'search'}
              value={scope.bankQuery}
              onChange={(e) => scope.setBankQuery(e.target.value)}
              placeholder={'Umumiy testlardan qidirish...'}
              className={
                'rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          )}
        </div>
      }
      {!scope.bankAccess.permissions?.view ? (
        <div className="library-empty">
          <h3>Umumiy bank yopiq</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Joriy tarifingizda umumiy bank yopiq. Kirishni ochish uchun maktabingiz bosh adminiga murojaat
            qiling.
          </p>
        </div>
      ) : (
        <div className={'grid gap-3 md:grid-cols-2'}>
          {
            <PaginatedCollection
              items={scope.sharedTests.filter((st) =>
                `${st.title} ${st.subject}`.toLowerCase().includes(scope.bankQuery.toLowerCase())
              )}
              renderItem={(st) => (
                <article
                  key={st.id}
                  className={'rounded-xl border border-slate-200 p-4 space-y-3 dark:border-slate-800'}
                >
                  {
                    <div>
                      {<h3 className={'font-semibold text-slate-900 dark:text-white'}>{st.title}</h3>}
                      {
                        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
                          {st.subject}
                          {' \u00B7 '}
                          {st.count ?? st.questions?.length ?? 0}
                          {' savol'}
                        </p>
                      }
                    </div>
                  }
                  {view13(scope, st)}
                </article>
              )}
            />
          }
        </div>
      )}
    </section>
  );
}
