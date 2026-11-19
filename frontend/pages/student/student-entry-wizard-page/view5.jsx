// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Link } from '../../../lib/navigation.js';
import { ArrowLeft, ArrowRight } from '../../../components/icons.js';
export function view5(scope) {
  return (
    <div className={'flex items-center justify-between gap-3 pt-2'}>
      {scope.step > 1 ? (
        <button
          type={'button'}
          disabled={scope.busy}
          onClick={() => {
            scope.setStep((s) => s - 1);
            scope.setError('');
          }}
          className={
            'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }
        >
          {<ArrowLeft className={'h-4 w-4'} />}
          {<span>{'Orqaga'}</span>}
        </button>
      ) : (
        <Link
          to={'/eski-testlar'}
          className={
            'text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
          }
        >
          {'Kodsiz ochiq testlar'}
        </Link>
      )}
      {
        <button
          type={'submit'}
          disabled={scope.busy || (scope.step === 1 && !scope.resolved)}
          className={
            'inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50'
          }
        >
          {
            <span>
              {scope.busy ? 'Bajarilmoqda...' : scope.step === 4 ? 'Testni boshlash' : 'Davom etish'}
            </span>
          }
          {<ArrowRight className={'h-4 w-4'} />}
        </button>
      }
    </div>
  );
}
