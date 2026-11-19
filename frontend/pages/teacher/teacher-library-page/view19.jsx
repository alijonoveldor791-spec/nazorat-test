// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { view18 } from './view18.jsx';
export function view19(scope) {
  return (
    <div className={'space-y-4'}>
      {
        <input
          type={'search'}
          value={scope.inspectSearch}
          onChange={(e) => scope.setInspectSearch(e.target.value)}
          placeholder={'Savol matnidan qidirish...'}
          className={
            'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
          }
        />
      }
      {
        <div className={'space-y-3'}>
          {(scope.inspectTopicData.questions || [])
            .filter((q) => q.q.toLowerCase().includes(scope.inspectSearch.toLowerCase()))
            .map((q) => (
              <div
                key={q.id}
                className={'rounded-xl border border-slate-200 p-4 text-sm space-y-2 dark:border-slate-800'}
              >
                {
                  <div className={'text-slate-900 dark:text-white'}>
                    {<SafeContent content={q.q} format={q.contentFormat} />}
                  </div>
                }
                {
                  <div className={'flex items-center justify-between pt-2 text-xs'}>
                    {
                      <span className={q.archived ? 'text-amber-600' : 'text-emerald-600'}>
                        {q.archived ? 'Arxivlangan' : 'Faol'}
                      </span>
                    }
                    {view18(scope, q)}
                  </div>
                }
              </div>
            ))}
        </div>
      }
    </div>
  );
}
