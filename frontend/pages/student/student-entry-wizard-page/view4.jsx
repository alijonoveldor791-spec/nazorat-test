// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view4(scope) {
  return (
    <dl className={'grid gap-3 text-sm sm:grid-cols-2'}>
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{'Maktab'}</dt>}
          {
            <dd className={'font-medium text-slate-900 dark:text-white'}>
              {scope.resolved.school.name}
              {' ('}
              {scope.resolved.school.public_school_id}
              {')'}
            </dd>
          }
        </div>
      }
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{'Test'}</dt>}
          {<dd className={'font-medium text-slate-900 dark:text-white'}>{scope.resolved.test.title}</dd>}
        </div>
      }
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{'Sinf / Guruh'}</dt>}
          {<dd className={'font-medium text-slate-900 dark:text-white'}>{scope.chosenClass?.name}</dd>}
        </div>
      }
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{"O'quvchi"}</dt>}
          {
            <dd className={'font-medium text-slate-900 dark:text-white'}>
              {scope.surname.trim()} {scope.name.trim()}
            </dd>
          }
        </div>
      }
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{'Savollar soni'}</dt>}
          {
            <dd className={'font-mono font-medium tabular-nums text-slate-900 dark:text-white'}>
              {scope.resolved.test.count}
              {' ta'}
            </dd>
          }
        </div>
      }
      {
        <div>
          {<dt className={'text-xs text-slate-500 dark:text-slate-400'}>{'Ajratilgan vaqt'}</dt>}
          {
            <dd className={'font-mono font-medium tabular-nums text-slate-900 dark:text-white'}>
              {scope.resolved.test.settings.timeLimitMin
                ? `${scope.resolved.test.settings.timeLimitMin} daqiqa`
                : 'Cheklanmagan'}
            </dd>
          }
        </div>
      }
    </dl>
  );
}
