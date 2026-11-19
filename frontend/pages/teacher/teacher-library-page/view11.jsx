// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { ChevronLeft, ChevronRight } from '../../../components/icons.js';
export function view11(scope) {
  return (
    <div className={'flex items-center gap-2'}>
      {
        <select
          value={scope.testPageSize}
          onChange={(e) => {
            scope.setTestPageSize(Number(e.target.value));
            scope.setTestPage(1);
          }}
          aria-label={'Sahifa hajmi'}
          className={
            'rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-950'
          }
        >
          {<option value={4}>{'4 ta'}</option>}
          {<option value={10}>{'10 ta'}</option>}
          {<option value={20}>{'20 ta'}</option>}
        </select>
      }
      {
        <button
          type={'button'}
          aria-label={'Oldingi sahifa'}
          disabled={scope.currentSavedPage <= 1}
          onClick={() => scope.setTestPage((p) => Math.max(1, p - 1))}
          className={'rounded-lg border border-slate-200 p-1.5 disabled:opacity-40 dark:border-slate-700'}
        >
          {<ChevronLeft className={'h-3.5 w-3.5'} />}
        </button>
      }
      {
        <button
          type={'button'}
          aria-label={'Keyingi sahifa'}
          disabled={scope.currentSavedPage >= scope.savedPages}
          onClick={() => scope.setTestPage((p) => Math.min(scope.savedPages, p + 1))}
          className={'rounded-lg border border-slate-200 p-1.5 disabled:opacity-40 dark:border-slate-700'}
        >
          {<ChevronRight className={'h-3.5 w-3.5'} />}
        </button>
      }
    </div>
  );
}
