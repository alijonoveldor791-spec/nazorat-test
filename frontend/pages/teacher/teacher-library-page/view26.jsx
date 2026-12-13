// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view25 } from './view25.jsx';
export function view26(scope) {
  return (
    <form id={'publish-online-form'} onSubmit={scope.handlePublishOnline} className={'space-y-4'}>
      {scope.tests.find((test) => test.id === scope.publishTestId)?.classIds?.length > 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Biriktirilgan auditoriyalar:{' '}
          {scope.tests
            .find((test) => test.id === scope.publishTestId)
            .classIds.map((id) => scope.classes.find((row) => row.id === id)?.name || id)
            .join(', ')}
          . Faollashtirilganda shu auditoriyalar saqlanadi.
        </p>
      )}
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium'}>{'Sinf yoki guruh'}</span>}
          {
            <select
              value={scope.pubClassId}
              onChange={(e) => scope.setPubClassId(e.target.value)}
              required={true}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            >
              {scope.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          }
        </label>
      }
      {view25(scope)}
      {
        <label className={'flex items-center gap-2 text-sm'}>
          {
            <input
              type={'checkbox'}
              checked={scope.pubShuffleQ}
              onChange={(e) => scope.setPubShuffleQ(e.target.checked)}
            />
          }
          {<span>{'Savollarni aralashtirish'}</span>}
        </label>
      }
      {
        <label className={'flex items-center gap-2 text-sm'}>
          {
            <input
              type={'checkbox'}
              checked={scope.pubShuffleO}
              onChange={(e) => scope.setPubShuffleO(e.target.checked)}
            />
          }
          {<span>{'Variantlarni aralashtirish'}</span>}
        </label>
      }
    </form>
  );
}
