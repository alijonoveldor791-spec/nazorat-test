// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Link } from '../../../lib/navigation.js';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
export function view3(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <h2 className={'font-display text-lg font-semibold text-slate-900 dark:text-white'}>
          {"Asosiy ma'lumotlar va auditoriya"}
        </h2>
      }
      {view1(scope)}
      {
        <div className={'space-y-2'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Biriktirilgan sinf va guruhlar'}
            </span>
          }
          {scope.classes.length === 0 ? (
            <p className={'text-sm text-amber-700 dark:text-amber-300'}>
              {'Avval'}{' '}
              {
                <Link to={'/oqituvchi/sinflar'} className={'underline font-medium'}>
                  {'Sinflar va guruhlar'}
                </Link>
              }{' '}
              {"bo'limida sinf yarating."}
            </p>
          ) : scope.visibleClasses.length === 0 ? (
            <p className={'text-xs text-slate-500 dark:text-slate-400'}>
              {"Tanlangan auditoriya turi va yo'nalishga mos sinf/guruh topilmadi."}
            </p>
          ) : (
            view2(scope)
          )}
        </div>
      }
    </section>
  );
}
