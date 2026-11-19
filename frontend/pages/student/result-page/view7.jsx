// O'quvchi natijasi, qoidabuzarlik soni va sahifalangan tahlil.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { Fragment } from 'react';
import { Link } from '../../../lib/navigation.js';
import { view3 } from './view3.jsx';
import { view4 } from './view4.jsx';
import { view5 } from './view5.jsx';
import { view6 } from './view6.jsx';
export function view7(scope) {
  return (
    <Fragment>
      {view3(scope)}
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Qoidabuzarliklar: {scope.result.violationCount ?? 0} marta
      </p>
      {scope.result.sections && scope.result.sections.length > 0 && view4(scope)}
      {scope.result.results && scope.result.results.length > 0 && view5(scope)}
      {scope.result.review && scope.result.review.length > 0 && (
        <section
          className={
            'space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>
              {'Javoblarni tahlil qiling'}
            </h2>
          }
          {
            <div className={'divide-y divide-slate-200 dark:divide-slate-800'}>
              {
                <PaginatedCollection
                  items={scope.result.review}
                  renderItem={(item, idx) => {
                    const isCorrect = item.selected === item.answer;
                    return view6(scope, idx, item, isCorrect);
                  }}
                />
              }
            </div>
          }
        </section>
      )}
      {
        <div className={'flex justify-center pt-2'}>
          {
            <Link
              to={'/'}
              className={
                'rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700'
              }
            >
              {'Bosh sahifaga qaytish'}
            </Link>
          }
        </div>
      }
    </Fragment>
  );
}
