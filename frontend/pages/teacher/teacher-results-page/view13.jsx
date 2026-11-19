// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { percent } from '../../../lib/format.js';
import { view12 } from './view12.jsx';
export function view13(scope) {
  return (
    <div className={'space-y-5'}>
      {
        <div
          className={
            'rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/60'
          }
        >
          {
            <p className={'font-semibold text-slate-900 dark:text-white'}>
              {scope.analysisData.title}
              {' \u00B7 '}
              {scope.analysisData.attempts}
              {' ta batafsil natija'}
            </p>
          }
          {
            <p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>
              {'Eski, javoblari saqlanmagan va boshqa tahrirdagi natijalar hisobga kiritilmaydi.'}
            </p>
          }
        </div>
      }
      {scope.analysisData.hardest.length > 0 && (
        <div className={'space-y-2'}>
          {<h3 className={'text-sm font-semibold text-slate-900 dark:text-white'}>{'Eng qiyin 5 savol'}</h3>}
          {
            <div className={'space-y-2'}>
              {scope.analysisData.hardest.map((q) => (
                <div
                  key={q.index}
                  className={
                    'flex items-start justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs dark:border-slate-800'
                  }
                >
                  {
                    <div className={'min-w-0 text-slate-700 dark:text-slate-200'}>
                      {
                        <span className={'font-semibold'}>
                          {q.index + 1}
                          {'.'}
                        </span>
                      }{' '}
                      {<SafeContent content={q.q} format={q.contentFormat} inline={true} />}
                    </div>
                  }
                  {
                    <span className={'font-bold tabular-nums text-red-600 shrink-0 dark:text-red-400'}>
                      {q.percent}
                      {'%'}
                    </span>
                  }
                </div>
              ))}
            </div>
          }
        </div>
      )}
      {view12(scope)}
    </div>
  );
}
