// Tanlangan filtrlar bo'yicha so'nggi beshta test va katalogni ko'rsatadi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

export function view1(scope) {
  const rows = scope.loading ? [] : scope.summary?.recent || [];
  return (
    <aside className={'results-recent no-print'} aria-label={"So'nggi testlar"}>
      {
        <div className={'results-section-heading'}>
          {<h2>{"So'nggi testlar"}</h2>}
          {
            <ActionButton
              loadingLabel={'Bajarilmoqda...'}
              type={'button'}
              onClick={() => scope.refresh()}
              disabled={scope.loading}
              className={'results-link'}
            >
              {'Yangilash'}
            </ActionButton>
          }
        </div>
      }
      {<p className={'results-context'}>{"Tanlangan filtrlar bo'yicha"}</p>}
      {rows.map((test) => (
        <button
          key={test.testId}
          type={'button'}
          className={'results-recent-item'}
          onClick={() => scope.selectTest(test.testId)}
          aria-pressed={scope.testId === test.testId}
        >
          {<strong>{test.testTitle}</strong>}
          {<span>{test.grade}</span>}
          {<span>{`${test.count} ta topshirish`}</span>}
        </button>
      ))}
      {!rows.length && (
        <p className={'results-context'}>{scope.loading ? 'Yuklanmoqda...' : 'Test topilmadi.'}</p>
      )}
      {
        <button
          type={'button'}
          className={'results-secondary'}
          disabled={scope.loading}
          onClick={() => {
            scope.setCatalogueSearch('');
            scope.setCatalogueOpen(true);
          }}
        >
          {"Barcha testlarni ko'rish"}
        </button>
      }
    </aside>
  );
}
