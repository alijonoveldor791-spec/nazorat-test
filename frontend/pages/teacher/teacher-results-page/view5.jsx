// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view4 } from './view4.jsx';
export function view5(scope) {
  return (
    <table className={'results-table w-full text-left text-sm'}>
      {
        <thead
          className={
            'border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
          }
        >
          {
            <tr>
              {<th className={'px-4 py-3'}>{'No'}</th>}
              {<th className={'px-4 py-3'}>{"O'quvchi"}</th>}
              {<th className={'px-4 py-3'}>{'Sinf'}</th>}
              {<th className={'px-4 py-3'}>{'Test'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Natija'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Foiz'}</th>}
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
