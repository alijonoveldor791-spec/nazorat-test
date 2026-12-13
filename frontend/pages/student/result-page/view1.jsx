// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { RefreshCw, Trash2 } from '../../../components/icons.js';
import { clearStoredResult } from '../../../lib/attempt-storage.js';
export function view1(scope) {
  return (
    <div className={'flex items-center gap-2'}>
      {
        <ActionButton
          loadingLabel={'Bajarilmoqda...'}
          type={'button'}
          disabled={scope.refreshing}
          onClick={() => scope.refresh(scope.saved)}
          className={
            'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<RefreshCw className={`h-3.5 w-3.5 ${scope.refreshing ? 'animate-spin' : ''}`} />}
          {<span>{'Yangilash'}</span>}
        </ActionButton>
      }
      {
        <button
          type={'button'}
          onClick={() => {
            clearStoredResult();
            scope.navigate('/', {
              replace: true,
            });
          }}
          className={
            'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<Trash2 className={'h-3.5 w-3.5'} />}
          {<span>{'Tozalash'}</span>}
        </button>
      }
    </div>
  );
}
