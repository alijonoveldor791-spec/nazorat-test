// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { LETTERS } from './shared.js';
export function view23(scope, i, q) {
  return (
    <article
      key={i}
      className={'rounded-xl border border-slate-200 p-4 text-sm space-y-2 dark:border-slate-800'}
    >
      {
        <div className={'font-semibold text-slate-900 dark:text-white'}>
          {i + 1}
          {'. '}
          {<SafeContent content={q.q} format={q.contentFormat} inline={true} />}
        </div>
      }
      {
        <div className={'space-y-1 text-xs text-slate-700 dark:text-slate-300'}>
          {q.options.map((opt, j) => (
            <p
              key={j}
              className={q.answer === j ? 'font-semibold text-emerald-700 dark:text-emerald-400' : ''}
            >
              {q.answer === j ? "To'g'ri: " : ''}
              {LETTERS[j]}
              {'. '}
              {<SafeContent content={opt} format={q.contentFormat} inline={true} />}
            </p>
          ))}
        </div>
      }
      {
        <ActionButton
          loadingLabel={'Almashtirilmoqda...'}
          type={'button'}
          disabled={scope.draftBusy}
          onClick={() => scope.handleReplaceDraftQuestion(i)}
          className={
            'rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200'
          }
        >
          {'Shu mavzudan almashtirish'}
        </ActionButton>
      }
    </article>
  );
}
