// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { CompactTestRow } from './compact-test-row.jsx';
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view7 } from './view7.jsx';
import { view8 } from './view8.jsx';
export function view9(scope) {
  return (
    <div className={scope.viewMode === 'cards' ? 'grid gap-4 md:grid-cols-2' : 'space-y-3'}>
      {
        <PaginatedCollection
          items={scope.visibleTests}
          alwaysShow
          renderItem={(test) => {
            const assignedClasses = test.classIds.map(
              (id) =>
                scope.classMap.get(id) || {
                  id,
                  name: 'Eski sinf',
                  kind: 'class',
                }
            );
            const regularNames = assignedClasses
              .filter((c) => c.kind !== 'group')
              .map((c) => c.name)
              .join(', ');
            const groupNames = assignedClasses
              .filter((c) => c.kind === 'group')
              .map((c) => c.name)
              .join(', ');
            const qCount = test.count ?? test.questionCount ?? test.questions?.length ?? 0;
            const statusColor =
              test.status === 'active'
                ? 'text-emerald-700 dark:text-emerald-400'
                : test.status === 'scheduled'
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400';
            if (scope.viewMode !== 'cards')
              return (
                <CompactTestRow
                  key={test.id}
                  scope={scope}
                  test={test}
                  regularNames={regularNames}
                  groupNames={groupNames}
                  qCount={qCount}
                />
              );
            return (
              <article
                key={test.id}
                className={
                  'flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }
              >
                {view7(scope, test, statusColor, regularNames, groupNames, qCount)}
                {view8(scope, test)}
              </article>
            );
          }}
        />
      }
    </div>
  );
}
