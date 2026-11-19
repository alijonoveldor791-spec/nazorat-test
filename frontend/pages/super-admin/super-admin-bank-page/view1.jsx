// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { ShieldCheck } from '../../../components/icons.js';
import { view0 } from './view0.jsx';
export function view1(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex items-center gap-2'}>
          {<ShieldCheck className={'h-5 w-5 text-blue-600 dark:text-blue-400'} />}
          {<h2 className={'font-display text-lg font-bold'}>{'Tarif va maktab istisnolari'}</h2>}
        </div>
      }
      {view0(scope)}
      {scope.policies.length > 0 && (
        <div className={'space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800'}>
          {
            <p className={'text-xs font-semibold uppercase tracking-wider text-slate-500'}>
              {'Saqlangan qoidalar'}
            </p>
          }
          {
            <div className={'flex flex-wrap gap-2'}>
              {
                <PaginatedCollection
                  items={scope.policies}
                  renderItem={(p) => (
                    <button
                      key={p.id}
                      type={'button'}
                      onClick={() => scope.loadPolicyIntoForm(p)}
                      className={
                        'rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200'
                      }
                    >
                      {p.id}
                    </button>
                  )}
                />
              }
            </div>
          }
        </div>
      )}
    </section>
  );
}
