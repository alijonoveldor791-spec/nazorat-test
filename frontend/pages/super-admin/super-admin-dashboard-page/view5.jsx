// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view5(scope) {
  return (
    <table className={'w-full text-left text-sm'}>
      {
        <thead
          className={
            'border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950'
          }
        >
          {
            <tr>
              {<th className={'px-4 py-3'}>{'Maktab'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Sinflar'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Testlar'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Urinishlar'}</th>}
              {<th className={'px-4 py-3 text-right'}>{'Natijalar'}</th>}
            </tr>
          }
        </thead>
      }
      {
        <tbody className={'divide-y divide-slate-100 dark:divide-slate-800'}>
          {scope.stats.bySchool.map((row) => {
            const sch = scope.schools.find((s) => s.id === row.schoolId);
            return (
              <tr key={row.schoolId}>
                {
                  <td className={'px-4 py-3 font-medium text-slate-900 dark:text-white'}>
                    {sch?.name || row.schoolId}
                  </td>
                }
                {<td className={'px-4 py-3 text-right tabular-nums'}>{row.classes}</td>}
                {<td className={'px-4 py-3 text-right tabular-nums'}>{row.tests}</td>}
                {<td className={'px-4 py-3 text-right tabular-nums'}>{row.attempts}</td>}
                {<td className={'px-4 py-3 text-right tabular-nums'}>{row.results}</td>}
              </tr>
            );
          })}
        </tbody>
      }
    </table>
  );
}
