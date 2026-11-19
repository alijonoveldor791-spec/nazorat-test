// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Clock, HelpCircle, Repeat, Shuffle } from '../../../components/icons.js';
export function view4(scope, test, qCount) {
  return (
    <div
      className={'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400'}
    >
      {
        <span className={'inline-flex items-center gap-1 tabular-nums'}>
          {<Clock className={'h-3.5 w-3.5'} />}
          {test.settings.timeLimitMin ? `${test.settings.timeLimitMin} daqiqa` : 'Vaqt cheklanmagan'}
        </span>
      }
      {
        <span className={'inline-flex items-center gap-1 tabular-nums'}>
          {<HelpCircle className={'h-3.5 w-3.5'} />}
          {qCount}
          {' savol'}
          {test.settings.questionsPerAttempt ? ` / bazada ${test.bankCount ?? qCount}` : ''}
        </span>
      }
      {
        <span className={'inline-flex items-center gap-1 tabular-nums'}>
          {<Repeat className={'h-3.5 w-3.5'} />}
          {test.settings.maxAttempts}
          {' urinish'}
        </span>
      }
      {test.settings.shuffleQuestions && (
        <span className={'inline-flex items-center gap-1'}>
          {<Shuffle className={'h-3.5 w-3.5'} />}
          {'Aralashtiriladi'}
        </span>
      )}
    </div>
  );
}
