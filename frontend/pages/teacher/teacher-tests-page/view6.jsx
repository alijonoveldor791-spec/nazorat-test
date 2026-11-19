// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { KeyRound } from '../../../components/icons.js';
import { CODE_STATE_LABELS } from './shared.js';
import { view5 } from './view5.jsx';
export function view6(scope, test) {
  return (
    <div
      className={
        'rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60'
      }
    >
      {
        <div className={'flex items-center justify-between gap-2 text-xs'}>
          {
            <span className={'flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300'}>
              {<KeyRound className={'h-3.5 w-3.5'} />}
              {<span>{'Umumiy test kodi'}</span>}
            </span>
          }
          {
            <span
              className={`font-semibold ${test.testCode.state === 'active' ? 'text-emerald-700 dark:text-emerald-400' : test.testCode.state === 'revoked' ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'}`}
            >
              {CODE_STATE_LABELS[test.testCode.state] || test.testCode.state}
            </span>
          }
        </div>
      }
      {
        <div className={'mt-2 flex flex-wrap items-center justify-between gap-2'}>
          {
            <strong className={'font-mono text-lg font-bold tracking-wider text-slate-900 dark:text-white'}>
              {test.testCode.value}
            </strong>
          }
          {view5(scope, test)}
        </div>
      }
    </div>
  );
}
