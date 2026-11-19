// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { Fragment } from 'react';
import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { LETTERS } from './shared.js';
export function view10(scope, idx, q, isCorrect, chosen) {
  return (
    <div key={idx} className={'rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-800'}>
      {
        <div className={'font-medium text-slate-900 dark:text-white'}>
          {idx + 1}
          {'. '}
          {<SafeContent content={q.q} format={q.contentFormat} inline={true} />}
        </div>
      }
      {
        <div className={'mt-2 space-y-1 text-xs'}>
          {
            <p
              className={
                isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
              }
            >
              {"O'quvchi javobi:"}{' '}
              {chosen === null ? (
                'Javobsiz'
              ) : (
                <Fragment>
                  {LETTERS[chosen]}
                  {'.'}{' '}
                  {<SafeContent content={q.options[chosen] || ''} format={q.contentFormat} inline={true} />}
                </Fragment>
              )}
            </p>
          }
          {q.answer !== undefined && (
            <p className={'text-slate-600 dark:text-slate-300'}>
              {"To'g'ri javob: "}
              {LETTERS[q.answer]}
              {'.'}{' '}
              {<SafeContent content={q.options[q.answer] || ''} format={q.contentFormat} inline={true} />}
            </p>
          )}
        </div>
      }
    </div>
  );
}
