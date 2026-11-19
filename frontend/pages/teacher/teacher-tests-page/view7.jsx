// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { formatDateTime } from '../../../lib/format.js';
import { view3 } from './view3.jsx';
import { view4 } from './view4.jsx';
import { view6 } from './view6.jsx';
export function view7(scope, test, statusColor, regularNames, groupNames, qCount) {
  return (
    <div className={'space-y-3'}>
      {<div className={'flex items-start justify-between gap-3'}>{view3(scope, test, statusColor)}</div>}
      {
        <div className={'text-xs text-slate-600 space-y-1 dark:text-slate-400'}>
          {regularNames && (
            <p>
              {'Fan: '}
              {
                <span className={'font-medium text-slate-800 dark:text-slate-200'}>
                  {test.subject || 'Belgilanmagan'}
                </span>
              }
              {' \u00B7 Sinf:'}{' '}
              {<span className={'font-medium text-slate-800 dark:text-slate-200'}>{regularNames}</span>}
            </p>
          )}
          {groupNames && (
            <p>
              {"Yo'nalish: "}
              {
                <span className={'font-medium text-slate-800 dark:text-slate-200'}>
                  {test.direction || '—'}
                </span>
              }
              {' \u00B7 Guruh:'}{' '}
              {<span className={'font-medium text-slate-800 dark:text-slate-200'}>{groupNames}</span>}
            </p>
          )}
        </div>
      }
      {view4(scope, test, qCount)}
      {(test.schedule?.start || test.schedule?.end) && (
        <div className={'text-xs text-slate-500 dark:text-slate-400'}>
          {'Boshlanish: '}
          {formatDateTime(test.schedule?.start)}
          {' \u00B7 Tugash: '}
          {formatDateTime(test.schedule?.end)}
        </div>
      )}
      {test.testCode ? (
        view6(scope, test)
      ) : (
        <p className={'text-xs text-slate-400'}>{"Kod uchun maktab bog'lanishi kerak."}</p>
      )}
    </div>
  );
}
