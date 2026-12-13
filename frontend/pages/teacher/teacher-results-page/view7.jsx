// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view5 } from './view5.jsx';
import { view6 } from './view6.jsx';
import { ResultSelection } from './result-selection.jsx';
export function view7(scope) {
  return (
    <section
      className={
        'rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900'
      }
    >
      <ResultSelection scope={scope} />
      {scope.loading ? (
        <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
      ) : scope.error ? (
        <div className={'p-8'} role={'alert'}>
          {<p>{scope.error}</p>}
          {
            <button type={'button'} className={'results-secondary'} onClick={() => scope.loadResults()}>
              {'Qayta urinish'}
            </button>
          }
        </div>
      ) : scope.rows.length === 0 ? (
        <div className={'p-8'}>
          {
            <EmptyState
              title={'Natijalar topilmadi'}
              description={"Filtrni o'zgartiring yoki o'quvchilar test topshirishini kuting."}
            />
          }
        </div>
      ) : (
        <div className={'overflow-x-auto'}>{view5(scope)}</div>
      )}
      {scope.total > 0 && (
        <div
          className={
            'results-pagination flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 no-print'
          }
        >
          {
            <span className={'tabular-nums'}>
              {`${(scope.page - 1) * 20 + 1}–${Math.min(scope.page * 20, scope.total)} / ${scope.total} ta yozuv · `}
              {scope.page}
              {' / '}
              {scope.pages}
              {' sahifa'}
            </span>
          }
          {view6(scope)}
        </div>
      )}
    </section>
  );
}
