// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view0 } from './view0.jsx';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
import { view3 } from './view3.jsx';
import { view4 } from './view4.jsx';
import { view5 } from './view5.jsx';
import { view6 } from './view6.jsx';
export function view7(scope) {
  return (
    <div className={'space-y-6'}>
      {view0(scope)}
      {
        <div
          className={
            'flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {[
            ['schools', 'Maktablar'],
            ['create', "Maktab qo'shish"],
            ['subscriptions', 'Obunalar'],
            ['statistics', 'Statistika'],
            ['settings', 'Parol sozlamasi'],
          ].map(([id, label]) => (
            <button
              key={id}
              type={'button'}
              onClick={() => scope.setTab(id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${scope.tab === id ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
            >
              {label}
            </button>
          ))}
        </div>
      }
      {scope.tab === 'schools' && (
        <div className={'space-y-4'}>
          {view1(scope)}
          {scope.loading ? (
            <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
          ) : scope.visibleSchools.length === 0 ? (
            <EmptyState title={'Maktab topilmadi'} description={'Qidiruv yoki filtrni tekshiring.'} />
          ) : (
            view2(scope)
          )}
        </div>
      )}
      {scope.tab === 'create' && (
        <section
          className={
            'max-w-lg rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>
              {"Yangi maktab qo'shish"}
            </h2>
          }
          {view3(scope)}
        </section>
      )}
      {scope.tab === 'subscriptions' && view4(scope)}
      {scope.tab === 'statistics' && scope.stats && (
        <section
          className={
            'rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {<div className={'overflow-x-auto'}>{view5(scope)}</div>}
        </section>
      )}
      {scope.tab === 'settings' && view6(scope)}
    </div>
  );
}
