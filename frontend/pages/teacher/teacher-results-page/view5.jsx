// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view4 } from './view4.jsx';
export function view5(scope) {
  return (
    <table className={'results-table w-full text-left text-sm'}>
      <caption className="p-4 text-left text-xs text-slate-500 dark:text-slate-400">
        Ball ulushi = olingan ball / maksimal ball. Yuqori: 86-100%; Yaxshi: 71-85,9%; O'rta: 56-70,9%; Past:
        0-55,9%.
      </caption>
      {
        <thead
          className={
            'border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
          }
        >
          {
            <tr>
              <th className="px-4 py-3 no-print">
                <input
                  type="checkbox"
                  aria-label="Sahifadagi barcha natijalarni tanlash"
                  disabled={!scope.selectableResults.length || scope.bulkBusy || scope.selectionBusy}
                  checked={
                    scope.selectableResults.length > 0 &&
                    scope.selectableResults.every((row) => scope.selectedResults.has(row.id))
                  }
                  ref={(node) => {
                    if (node)
                      node.indeterminate =
                        scope.selectableResults.some((row) => scope.selectedResults.has(row.id)) &&
                        !scope.selectableResults.every((row) => scope.selectedResults.has(row.id));
                  }}
                  onChange={(event) => scope.togglePageResults(event.target.checked)}
                />
              </th>
              {<th className={'px-4 py-3'}>{'No'}</th>}
              {<th className={'px-4 py-3'}>{"O'quvchi"}</th>}
              {<th className={'px-4 py-3'}>{'Sinf'}</th>}
              {<th className={'px-4 py-3'}>{'Test'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Natija'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Ball ulushi'}</th>}
              {<th className={'px-4 py-3'}>{'Vaqt'}</th>}
              {<th className={'px-4 py-3'}>{'Holat'}</th>}
              <th className="px-4 py-3">Qoidabuzarliklar</th>
              {<th className={'px-4 py-3 text-right no-print'}>{'Amallar'}</th>}
            </tr>
          }
        </thead>
      }
      {
        <tbody className={'divide-y divide-slate-100 dark:divide-slate-800'}>
          {scope.rows.map((r, index) => view4(scope, r, index))}
        </tbody>
      }
    </table>
  );
}
