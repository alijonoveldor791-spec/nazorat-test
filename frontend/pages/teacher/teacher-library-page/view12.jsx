// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view8 } from './view8.jsx';
import { view9 } from './view9.jsx';
import { view10 } from './view10.jsx';
import { view11 } from './view11.jsx';
export function view12(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          {
            <h2 className={'font-display text-lg font-bold text-slate-900 dark:text-white'}>
              {scope.savedTestsTitle || 'Saqlangan testlar'}
              {' ('}
              {scope.filteredSavedTests.length}
              {')'}
            </h2>
          }
          {view8(scope)}
        </div>
      }
      {scope.pagedSavedTests.length === 0 ? (
        <EmptyState
          title={"So'rovingiz bo'yicha test topilmadi"}
          description={"Mavzulardan test qoralamasini tuzing yoki qidiruvni o'zgartiring."}
        />
      ) : (
        <div className={'space-y-3'}>
          {scope.pagedSavedTests.map((t, i) => {
            const own = t.origin?.type !== 'shared';
            const perms = scope.bankAccess.permissions || {};
            const qCount = t.count ?? t.questionCount ?? t.questions?.length ?? 0;
            return (
              <article
                key={t.id}
                className={'rounded-xl border border-slate-200 p-4 library-test-card dark:border-slate-800'}
              >
                {
                  <div className={'flex flex-wrap items-start justify-between gap-2'}>
                    {view9(scope, i, t, qCount, own)}
                  </div>
                }
                {view10(scope, own, perms, t)}
              </article>
            );
          })}
        </div>
      )}
      {!scope.filteredSavedTests.length && (
        <button
          type="button"
          onClick={() => {
            scope.setTestQuery('');
            scope.setSubjectFilter('');
            scope.setTestStatusTab(0);
            scope.setTestPage(1);
          }}
        >
          Filtrni tozalash
        </button>
      )}
      {scope.filteredSavedTests.length > 0 && (
        <div
          className={
            'flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-600 dark:text-slate-400'
          }
        >
          {
            <span className={'tabular-nums'}>
              {'Sahifa '}
              {scope.currentSavedPage}
              {' / '}
              {scope.savedPages}
              {' \u00B7 Jami '}
              {scope.filteredSavedTests.length}
              {' ta'}
            </span>
          }
          {view11(scope)}
        </div>
      )}
    </section>
  );
}
