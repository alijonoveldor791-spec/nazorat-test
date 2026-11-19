// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
import { view3 } from './view3.jsx';
export function view4(scope) {
  return (
    <section className={'space-y-4 lg:col-span-7'}>
      {view1(scope)}
      {
        <div className={'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400'}>
          {<span className={'font-medium uppercase tracking-wider'}>{'Mavzular'}</span>}
          {
            <span className={'tabular-nums'}>
              {scope.visibleTopics.length}
              {' ta mavzu'}
            </span>
          }
        </div>
      }
      {scope.loading ? (
        <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
      ) : scope.visibleTopics.length === 0 ? (
        <EmptyState
          title={'Mavzu topilmadi'}
          description={'Yangi mavzu yarating yoki filtrlarni tozalang.'}
        />
      ) : (
        <div className={'space-y-3'}>
          {
            <PaginatedCollection
              items={scope.visibleTopics}
              renderItem={(topic, idx) => {
                const chosen = scope.selectedTopicIds.has(topic.id);
                return (
                  <article
                    key={topic.id}
                    className={`rounded-2xl border p-4 transition-colors ${chosen ? 'border-blue-500 bg-blue-50/40 dark:border-blue-500 dark:bg-blue-950/20' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'}`}
                  >
                    {view2(scope, idx, topic)}
                    {view3(scope, chosen, topic)}
                  </article>
                );
              }}
            />
          }
        </div>
      )}
    </section>
  );
}
