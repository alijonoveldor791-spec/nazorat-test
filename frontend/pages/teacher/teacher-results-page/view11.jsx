// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { formatScore } from '../../../lib/format.js';
import { view9 } from './view9.jsx';
import { view10 } from './view10.jsx';
export function view11(scope) {
  return (
    <div className={'space-y-4'}>
      {view9(scope)}
      {scope.detailRow.sections && scope.detailRow.sections.length > 0 && (
        <div className={'grid gap-2 sm:grid-cols-2'}>
          {scope.detailRow.sections.map((sec, idx) => (
            <div
              key={idx}
              className={
                'flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-800'
              }
            >
              {
                <div>
                  {<p className={'font-medium text-slate-900 dark:text-white'}>{sec.subject}</p>}
                  {<p className={'text-xs text-slate-500 dark:text-slate-400'}>{sec.type}</p>}
                </div>
              }
              {
                <span className={'font-semibold tabular-nums text-slate-900 dark:text-white'}>
                  {formatScore(sec.score)}
                  {' / '}
                  {formatScore(sec.maxScore ?? sec.total)}
                </span>
              }
            </div>
          ))}
        </div>
      )}
      {scope.detailRow.questions?.length ? (
        <div className={'space-y-3'}>
          {
            <PaginatedCollection
              items={scope.detailRow.questions}
              renderItem={(q, idx) => {
                const chosen = scope.detailRow.answers?.[idx] ?? null;
                const isCorrect = chosen === q.answer;
                return view10(scope, idx, q, isCorrect, chosen);
              }}
            />
          }
        </div>
      ) : (
        <EmptyState
          title={'Batafsil javoblar saqlanmagan'}
          description={"Eski natija: ball va foiz to'liq ko'rsatilgan."}
        />
      )}
    </div>
  );
}
