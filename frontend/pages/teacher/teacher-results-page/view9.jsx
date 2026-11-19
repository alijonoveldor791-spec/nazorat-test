// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { formatDateTime, percent, resultScore } from '../../../lib/format.js';
export function view9(scope) {
  return (
    <div
      className={
        'rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/60'
      }
    >
      {
        <p className={'font-semibold text-slate-900 dark:text-white'}>
          {scope.detailRow.surname} {scope.detailRow.name}
          {' \u00B7 '}
          {scope.detailRow.grade}
        </p>
      }
      {
        <p className={'mt-1 text-slate-600 dark:text-slate-300'}>
          {resultScore(scope.detailRow)}
          {' ('}
          {percent(scope.detailRow)}
          {'%)'}
        </p>
      }
      {
        <p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>
          {'Sarflangan vaqt:'}{' '}
          {scope.detailRow.durationSec == null
            ? 'Eski yozuvda saqlanmagan'
            : `${scope.detailRow.durationSec} soniya`}{' '}
          {'\u00B7 Qoidabuzarliklar: '}
          {scope.detailRow.violationCount || 0}
          {scope.detailRow.terminatedViolation ? ' (Qoidabuzarlik tufayli yakunlangan)' : ''}
        </p>
      }
      {
        <p className={'mt-1 text-xs text-slate-500 dark:text-slate-400'}>
          {'Skrinshotga urinishlar: '}
          {scope.detailRow.screenshotCount ??
            (scope.detailRow.violationLog || []).filter((event) => event.type === 'printscreen').length}
        </p>
      }
      {(scope.detailRow.violationLog || []).length > 0 && (
        <details className={'mt-2 text-xs text-slate-600 dark:text-slate-300'}>
          {<summary className={'cursor-pointer font-medium'}>{'Qoidabuzarliklar logi'}</summary>}
          {
            <div className={'mt-1.5 space-y-1 pl-2'}>
              {scope.detailRow.violationLog.map((ev, idx) => (
                <p key={idx}>
                  {ev.type}
                  {' \u00B7 '}
                  {formatDateTime(ev.at)}
                </p>
              ))}
            </div>
          }
        </details>
      )}
    </div>
  );
}
