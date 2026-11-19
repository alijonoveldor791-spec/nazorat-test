// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view4(scope) {
  return (
    <div className={'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Test turi'}</span>}
          {
            <select
              value={scope.testType}
              onChange={(e) => {
                const next = e.target.value;
                scope.setTestType(next);
                if (next === 'block') scope.setScoringMode('dtm');
              }}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            >
              {<option value={'ordinary'}>{'Oddiy test'}</option>}
              {<option value={'block'}>{'Blok test'}</option>}
            </select>
          }
        </label>
      }
      {scope.testType === 'block' && (
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Baholash rejimi'}
            </span>
          }
          {
            <select
              value={scope.scoringMode}
              onChange={(e) => scope.setScoringMode(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            >
              {<option value={'dtm'}>{'DTM (189 ball)'}</option>}
              {<option value={'normal'}>{'Oddiy (1 ball)'}</option>}
            </select>
          }
        </label>
      )}
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Vaqt chegarasi (daqiqa, 0 = cheksiz)'}
            </span>
          }
          {
            <input
              type={'number'}
              min={0}
              max={240}
              value={scope.timeLimitMin}
              onChange={(e) => scope.setTimeLimitMin(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Urinishlar soni'}
            </span>
          }
          {
            <input
              type={'number'}
              min={1}
              max={100}
              value={scope.maxAttempts}
              onChange={(e) => scope.setMaxAttempts(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Qoidabuzarlik limiti'}
            </span>
          }
          {
            <input
              type={'number'}
              min={1}
              max={20}
              value={scope.violationLimit}
              onChange={(e) => scope.setViolationLimit(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
          {
            <small className={'block text-xs text-slate-500 dark:text-slate-400'}>
              {'Skrinshot va boshqa qoidabuzarliklar birga sanaladi. Limitga yetganda test yakunlanadi.'}
            </small>
          }
        </label>
      }
      {scope.testType === 'ordinary' && (
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Har urinishga savollar soni (0 = barchasi)'}
            </span>
          }
          {
            <input
              type={'number'}
              min={0}
              max={200}
              value={scope.questionsPerAttempt}
              onChange={(e) => scope.setQuestionsPerAttempt(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      )}
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {"Natijani ko'rsatish"}
            </span>
          }
          {
            <select
              value={scope.hideResults ? 'hide' : 'show'}
              onChange={(e) => scope.setHideResults(e.target.value === 'hide')}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            >
              {<option value={'show'}>{"O'quvchiga ko'rsatilsin"}</option>}
              {<option value={'hide'}>{'Yashirilsin'}</option>}
            </select>
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Boshlanish vaqti (Toshkent)'}
            </span>
          }
          {
            <input
              type={'datetime-local'}
              value={scope.scheduleStart}
              onChange={(e) => scope.setScheduleStart(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {'Tugash vaqti (Toshkent)'}
            </span>
          }
          {
            <input
              type={'datetime-local'}
              value={scope.scheduleEnd}
              onChange={(e) => scope.setScheduleEnd(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      }
    </div>
  );
}
