// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { Fragment } from 'react';
import { Link } from '../../../lib/navigation.js';
import {
  Copy,
  Download,
  Edit3,
  PauseCircle,
  PlayCircle,
  Trash2,
  UserPlus,
} from '../../../components/icons.js';
export function view8(scope, test) {
  return (
    <footer
      className={
        'mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800'
      }
    >
      {
        <Link
          to={`/oqituvchi/test-tahrir?id=${encodeURIComponent(test.id)}`}
          className={
            'inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap'
          }
        >
          {<Edit3 className={'h-3.5 w-3.5'} />}
          {<span>{'Tahrirlash'}</span>}
        </Link>
      }
      {
        <ActionButton
          loadingLabel={'Yangilanmoqda...'}
          type={'button'}
          onClick={() => scope.handleToggle(test.id)}
          className={
            'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {test.active ? (
            <Fragment>
              {<PauseCircle className={'h-3.5 w-3.5'} />}
              {<span>{"To'xtatish"}</span>}
            </Fragment>
          ) : (
            <Fragment>
              {<PlayCircle className={'h-3.5 w-3.5'} />}
              {<span>{'Faollashtirish'}</span>}
            </Fragment>
          )}
        </ActionButton>
      }
      {
        <button
          type={'button'}
          onClick={() => scope.openAssignModal(test)}
          title={'Sinf yoki guruh biriktirish'}
          className={
            'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<UserPlus className={'h-3.5 w-3.5'} />}
          {<span>{'Biriktirish'}</span>}
        </button>
      }
      {
        <ActionButton
          loadingLabel={'Nusxa yaratilmoqda...'}
          type={'button'}
          onClick={() => scope.handleDuplicate(test.id)}
          title={'Nusxa olish'}
          className={
            'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<Copy className={'h-3.5 w-3.5'} />}
          {<span>{'Nusxa'}</span>}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={() => scope.handleExportAiken(test.id)}
          title={'Aiken .txt eksport'}
          className={
            'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<Download className={'h-3.5 w-3.5'} />}
          {<span>{'Aiken'}</span>}
        </ActionButton>
      }
      {
        <button
          type={'button'}
          onClick={() => scope.setDeleteTarget(test)}
          aria-label={`${test.title} o'chirish`}
          className={
            'ml-auto inline-flex items-center rounded-lg border border-transparent p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400'
          }
        >
          {<Trash2 className={'h-4 w-4'} />}
        </button>
      }
    </footer>
  );
}
