// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Link } from '../../../lib/navigation.js';
import { ShieldCheck } from '../../../components/icons.js';
import { view0 } from './view0.jsx';
export function view1(scope) {
  return (
    <div
      className={
        'rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex items-center gap-3 mb-5'}>
          {
            <div
              className={
                'flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400'
              }
            >
              {<ShieldCheck className={'h-5 w-5'} />}
            </div>
          }
          {
            <div>
              {
                <h1
                  className={'font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white'}
                >
                  {"O'qituvchi kabinetiga kirish"}
                </h1>
              }
              {
                <p className={'text-sm text-slate-500 dark:text-slate-400'}>
                  {'Maktab admini yoki bosh admin login va paroli'}
                </p>
              }
            </div>
          }
        </div>
      }
      {view0(scope)}
      {
        <div
          className={
            'mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400'
          }
        >
          {"O'quvchimisiz?"}{' '}
          {
            <Link
              to={'/test-kirish'}
              className={'font-medium text-blue-600 hover:underline dark:text-blue-400'}
            >
              {"Testga kirish sahifasiga o'ting"}
            </Link>
          }
        </div>
      }
    </div>
  );
}
