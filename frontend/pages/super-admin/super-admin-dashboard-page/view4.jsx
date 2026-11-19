// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { formatDateTime } from '../../../lib/format.js';
export function view4(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-6 space-y-3 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {<h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>{'Obunalar'}</h2>}
      {scope.schools.length === 0 ? (
        <p className={'text-sm text-slate-500'}>{"Obunalar hali yo'q."}</p>
      ) : (
        <div className={'divide-y divide-slate-100 dark:divide-slate-800'}>
          {
            <PaginatedCollection
              items={scope.schools}
              renderItem={(row) => (
                <div
                  key={row.id}
                  className={'flex flex-wrap items-center justify-between gap-2 py-3 text-sm'}
                >
                  {<span className={'font-semibold text-slate-900 dark:text-white'}>{row.name}</span>}
                  {
                    <span className={'text-slate-600 dark:text-slate-300'}>
                      {row.subscription ? (row.subscriptionActive ? 'Faol' : 'Tugagan') : 'Belgilanmagan'}{' '}
                      {'\u00B7 '}
                      {formatDateTime(row.subscription?.endsAt)}
                    </span>
                  }
                </div>
              )}
            />
          }
        </div>
      )}
    </section>
  );
}
