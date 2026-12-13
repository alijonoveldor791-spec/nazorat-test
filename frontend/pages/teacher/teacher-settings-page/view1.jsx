// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { Download, Upload } from '../../../components/icons.js';
export function view1(scope) {
  return (
    <div className={'flex flex-wrap gap-3'}>
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={scope.handleDownloadBackup}
          className={
            'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
          }
        >
          {<Download className={'h-4 w-4'} />}
          {<span>{'Zaxira nusxa yuklab olish'}</span>}
        </ActionButton>
      }
      {
        <label
          className={
            'inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
          }
        >
          {<Upload className={'h-4 w-4'} />}
          {<span>{'Zaxiradan tiklash (.json)'}</span>}
          {
            <input
              type={'file'}
              accept={'.json,application/json'}
              onChange={scope.handleRestoreFile}
              className={'hidden'}
            />
          }
        </label>
      }
    </div>
  );
}
