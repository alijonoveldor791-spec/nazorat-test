// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { Fragment } from 'react';
import { Download, RotateCcw, Trash2 } from '../../../components/icons.js';
export function view8(scope) {
  return (
    <Fragment>
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={() => scope.handleDownloadWord(scope.detailRow.id)}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }
        >
          {<Download className={'h-3.5 w-3.5'} />}
          {<span>{'Word (.docx)'}</span>}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Ruxsat berilmoqda...'}
          type={'button'}
          onClick={() => scope.handleAllowRetake(scope.detailRow.id)}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }
        >
          {<RotateCcw className={'h-3.5 w-3.5'} />}
          {<span>{'Qayta topshirishga ruxsat'}</span>}
        </ActionButton>
      }
      {
        <button
          type={'button'}
          onClick={() => scope.setDeleteTarget(scope.detailRow.id)}
          className={
            'inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-red-700'
          }
        >
          {<Trash2 className={'h-3.5 w-3.5'} />}
          {<span>{"O'chirish"}</span>}
        </button>
      }
    </Fragment>
  );
}
