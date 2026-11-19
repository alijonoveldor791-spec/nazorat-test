// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view10 } from './view10.jsx';
export function view11(scope) {
  return (
    <form id={'assign-test-form'} onSubmit={scope.handleAssignSubmit} className={'space-y-4'}>
      {
        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
          {"Oldingi biriktirishlar saqlanadi. Qo'shimcha sinf yoki guruhlarni belgilang."}
        </p>
      }
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{"Yo'nalish"}</span>}
          {
            <select
              value={scope.assignDirection}
              onChange={(e) => {
                scope.setAssignDirection(e.target.value);
                scope.setAssignClassIds(new Set());
              }}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            >
              {<option value={''}>{'Faqat sinflar'}</option>}
              {scope.assignDirections.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          }
        </label>
      }
      {view10(scope)}
    </form>
  );
}
