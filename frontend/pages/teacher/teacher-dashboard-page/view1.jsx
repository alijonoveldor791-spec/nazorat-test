// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { Eye } from '../../../components/icons.js';
import { formatDateTime, percent } from '../../../lib/format.js';
export function view1(scope, row) {
  return (
    <tr key={row.id} className={'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'}>
      {
        <td className={'py-3 pr-3'}>
          {
            <div className={'font-medium text-slate-900 dark:text-white'}>
              {row.surname} {row.name}
            </div>
          }
          {<div className={'text-xs text-slate-500 dark:text-slate-400'}>{row.grade}</div>}
        </td>
      }
      {
        <td className={'py-3 pr-3'}>
          {<div className={'max-w-[180px] truncate text-slate-700 dark:text-slate-200'}>{row.testTitle}</div>}
          {<div className={'text-xs text-slate-500 dark:text-slate-400'}>{formatDateTime(row.time)}</div>}
        </td>
      }
      {
        <td className={'py-3 pr-3 text-right tabular-nums'}>
          {
            <span className={'font-semibold text-slate-900 dark:text-white'}>
              {percent(row)}
              {'%'}
            </span>
          }
          {
            <div className={'text-xs text-slate-500 dark:text-slate-400'}>
              {row.score}
              {'/'}
              {row.total}
            </div>
          }
        </td>
      }
      {
        <td className={'py-3 text-right'}>
          {
            <ActionButton
              loadingLabel={'Yuklanmoqda...'}
              type={'button'}
              onClick={() => scope.openDetail(row.id)}
              disabled={scope.detailLoading}
              className={
                'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              }
            >
              {<Eye className={'h-3.5 w-3.5'} />}
              {<span>{"Ko'rish"}</span>}
            </ActionButton>
          }
        </td>
      }
    </tr>
  );
}
