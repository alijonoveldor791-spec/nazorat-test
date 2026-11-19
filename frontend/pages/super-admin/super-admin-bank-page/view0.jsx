// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { ACTIONS } from './shared.js';
export function view0(scope) {
  return (
    <form onSubmit={scope.handleSavePolicy} className={'space-y-4'}>
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium'}>{'Tur'}</span>}
          {
            <select
              value={scope.policyType}
              onChange={(e) => scope.setPolicyType(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            >
              {<option value={'tariff'}>{'Tarif'}</option>}
              {<option value={'school'}>{'Maktab'}</option>}
            </select>
          }
        </label>
      }
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium'}>{'Target ID'}</span>}
          {
            <input
              type={'text'}
              required={true}
              value={scope.policyTarget}
              onChange={(e) => scope.setPolicyTarget(e.target.value)}
              placeholder={'Tarif yoki maktab ichki IDsi'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium'}>{'Tarif ID'}</span>}
          {
            <input
              type={'text'}
              value={scope.policyTariff}
              onChange={(e) => scope.setPolicyTariff(e.target.value)}
              placeholder={'Masalan: pro'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <div className={'space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800'}>
          {Object.entries(ACTIONS).map(([key, label]) => (
            <label key={key} className={'flex items-center justify-between gap-2 text-xs'}>
              {<span className={'text-slate-700 dark:text-slate-300'}>{label}</span>}
              {
                <select
                  value={scope.policyRules[key] || ''}
                  onChange={(e) =>
                    scope.setPolicyRules((prev) => ({
                      ...prev,
                      [key]: e.target.value,
                    }))
                  }
                  className={
                    'rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-950'
                  }
                >
                  {<option value={''}>{'Tarifdan'}</option>}
                  {<option value={'true'}>{'Ruxsat'}</option>}
                  {<option value={'false'}>{'Yopiq'}</option>}
                </select>
              }
            </label>
          ))}
        </div>
      }
      {
        <button
          type={'submit'}
          disabled={scope.policyBusy}
          className={
            'w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60'
          }
        >
          {scope.policyBusy ? 'Saqlanmoqda...' : 'Qoidani saqlash'}
        </button>
      }
    </form>
  );
}
