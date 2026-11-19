// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
export function view2(scope) {
  return (
    <section className={'space-y-4 lg:col-span-7'}>
      {
        <h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>
          {'Moderatsiya navbati ('}
          {scope.queue.length}
          {')'}
        </h2>
      }
      {scope.loading ? (
        <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
      ) : scope.queue.length === 0 ? (
        <EmptyState
          title={"Yuborilgan test yo'q"}
          description={"O'qituvchilar tomonidan umumiy bankka ulashilgan testlar shu yerda ko'rinadi."}
        />
      ) : (
        <div className={'space-y-3'}>
          {
            <PaginatedCollection
              items={scope.queue}
              renderItem={(t) => (
                <article
                  key={t.id}
                  className={
                    'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
                  }
                >
                  {
                    <div>
                      {
                        <h3 className={'font-display text-base font-bold text-slate-900 dark:text-white'}>
                          {t.title}
                        </h3>
                      }
                      {
                        <p className={'mt-0.5 text-xs text-slate-500 dark:text-slate-400'}>
                          {t.subject}
                          {' \u00B7 '}
                          {t.questions.length}
                          {' savol \u00B7 Holat: '}
                          {t.status}
                        </p>
                      }
                    </div>
                  }
                  {
                    <button
                      type={'button'}
                      onClick={() => scope.openReview(t)}
                      className={
                        'rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700'
                      }
                    >
                      {"Ko'rib chiqish"}
                    </button>
                  }
                </article>
              )}
            />
          }
        </div>
      )}
    </section>
  );
}
