// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view10(scope) {
  return (
    <div className={'space-y-2.5 text-sm text-slate-700 dark:text-slate-200'}>
      {
        <p>
          {<strong>{'Test turi:'}</strong>} {scope.testType === 'block' ? 'Blok test' : 'Oddiy test'}
        </p>
      }
      {
        <p>
          {<strong>{scope.title}</strong>}
          {' \u00B7 '}
          {scope.questions.length}
          {' savol'}
        </p>
      }
      {scope.shuffleQuestions && (
        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
          {scope.testType === 'block'
            ? "Savollar har bir fan bo'limining o'z ichida aralashtiriladi."
            : 'Savollar aralashtiriladi.'}
        </p>
      )}
      {scope.testType === 'ordinary' && scope.questionsPerAttempt > 0 && (
        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
          {'Har urinishga bazadan '}
          {scope.questionsPerAttempt}
          {' ta savol tanlanadi.'}
        </p>
      )}
      {scope.sectionsSummary.map((sec) => (
        <p key={sec.id} className={'text-xs text-slate-600 dark:text-slate-300'}>
          {sec.type}
          {' \u00B7 '}
          {sec.subject}
          {': '}
          {sec.count}
          {' savol'}
        </p>
      ))}
      {
        <p>
          {<strong>{'Auditoriya:'}</strong>}{' '}
          {scope.activeSelectedIds.map((id) => scope.classes.find((c) => c.id === id)?.name || id).join(', ')}
        </p>
      }
      {
        <p>
          {<strong>{'Vaqt:'}</strong>} {scope.timeLimitMin || 'Cheksiz'}
          {' daqiqa \u00B7 '}
          {<strong>{'Urinish:'}</strong>} {scope.maxAttempts}
        </p>
      }
    </div>
  );
}
