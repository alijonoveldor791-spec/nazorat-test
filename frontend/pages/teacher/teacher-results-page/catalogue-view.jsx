// Filtrlangan natijali testlarning qidiriladigan katalog oynasini ko'rsatadi.

import { Modal } from '../../../components/ui/modal.jsx';
export function catalogueView(scope) {
  const search = scope.catalogueSearch.trim().toLocaleLowerCase('uz');
  const rows = (scope.summary?.catalogue || []).filter((row) =>
    `${row.testTitle} ${row.grade}`.toLocaleLowerCase('uz').includes(search)
  );
  return (
    <Modal
      open={scope.catalogueOpen}
      title={'Natijasi mavjud testlar'}
      onClose={() => scope.setCatalogueOpen(false)}
    >
      {
        <label className={'results-catalogue-search'}>
          {'Testni qidirish'}
          {
            <input
              type={'search'}
              value={scope.catalogueSearch}
              placeholder={'Test nomi yoki sinf...'}
              onChange={(event) => scope.setCatalogueSearch(event.target.value)}
            />
          }
        </label>
      }
      {rows.map((test) => (
        <button
          key={test.testId}
          type={'button'}
          className={'results-recent-item'}
          onClick={() => {
            scope.selectTest(test.testId);
            scope.setCatalogueOpen(false);
          }}
        >
          {<strong>{test.testTitle}</strong>}
          {<span>{test.grade}</span>}
          {<span>{`${test.count} ta topshirish`}</span>}
        </button>
      ))}
      {!rows.length && <p>{'Test topilmadi.'}</p>}
    </Modal>
  );
}
