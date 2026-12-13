// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { ResultIndicator } from '../../../components/ui/result-indicator.jsx';
import { resultPerformance } from '../../../lib/result-performance.js';
import { formatDateTime, percent, resultScore } from '../../../lib/format.js';
import { view3 } from './view3.jsx';
import { statusLabel } from './result-status.js';
export function view4(scope, r, index) {
  return (
    <tr key={r.id} className={'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'}>
      <td className="px-4 py-3 no-print">
        <input
          type="checkbox"
          disabled={r.hasResult === false || scope.bulkBusy || scope.selectionBusy}
          checked={scope.selectedResults.has(r.id)}
          onChange={(event) => scope.toggleResult(r, event.target.checked)}
          aria-label={`${r.surname || ''} ${r.name || ''}: natijani tanlash`}
        />
      </td>
      {<td className={'px-4 py-3'}>{(scope.page - 1) * 20 + index + 1}</td>}
      {
        <td className={'px-4 py-3 font-medium text-slate-900 dark:text-white'}>
          {r.surname} {r.name}
        </td>
      }
      {<td className={'px-4 py-3 text-slate-600 dark:text-slate-300'}>{r.grade}</td>}
      {<td className={'px-4 py-3 text-slate-700 dark:text-slate-200'}>{r.testTitle}</td>}
      {
        <td className={'px-4 py-3 text-right tabular-nums text-slate-800 dark:text-slate-200'}>
          <span className={`result-score result-indicator-${resultPerformance(r).tone}`}>
            {r.hasResult === false ? '-' : resultScore(r)}
          </span>
        </td>
      }
      {
        <td className={'px-4 py-3 text-right tabular-nums font-semibold text-slate-900 dark:text-white'}>
          <ResultIndicator result={r} />
        </td>
      }
      {
        <td className={'px-4 py-3 text-xs text-slate-500 whitespace-nowrap dark:text-slate-400'}>
          {r.time ? formatDateTime(r.time) : '—'}
        </td>
      }
      {<td className={'px-4 py-3'}>{<span className={'results-status'}>{statusLabel(r)}</span>}</td>}
      <td className="px-4 py-3 tabular-nums">{r.violationCount ?? 0} marta</td>
      {r.hasResult === false ? <td className={'px-4 py-3 no-print'}>{'—'}</td> : view3(scope, r)}
    </tr>
  );
}
