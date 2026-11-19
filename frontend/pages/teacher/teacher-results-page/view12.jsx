// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { percent } from '../../../lib/format.js';
import { LETTERS } from './shared.js';
export function view12(scope) {
  return (
    <div className={'space-y-3'}>
      {<h3 className={'text-sm font-semibold text-slate-900 dark:text-white'}>{'Barcha savollar'}</h3>}
      {
        <PaginatedCollection
          items={scope.analysisData.questions}
          renderItem={(q) => (
            <div
              key={q.index}
              className={'rounded-xl border border-slate-200 p-4 text-xs space-y-2 dark:border-slate-800'}
            >
              {
                <div className={'font-semibold text-sm text-slate-900 dark:text-white'}>
                  {q.index + 1}
                  {'. '}
                  {<SafeContent content={q.q} format={q.contentFormat} inline={true} />}
                </div>
              }
              {
                <p className={'text-slate-700 dark:text-slate-200'}>
                  {"To'g'ri javob: "}
                  {
                    <strong className={'tabular-nums'}>
                      {q.percent}
                      {'%'}
                    </strong>
                  }
                  {' \u00B7 '}
                  {q.count}
                  {' javob'}
                </p>
              }
              {
                <p className={'text-slate-500 dark:text-slate-400'}>
                  {q.distribution.map((n, idx) => `${LETTERS[idx]}: ${n}`).join(' · ')}
                  {' \u00B7 Javobsiz:'} {q.unanswered}
                </p>
              }
            </div>
          )}
        />
      }
    </div>
  );
}
