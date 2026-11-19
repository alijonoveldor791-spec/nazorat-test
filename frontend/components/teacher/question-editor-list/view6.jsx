// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { LETTERS } from './shared.jsx';
import { view4 } from './view4.jsx';
import { view5 } from './view5.jsx';
export function view6(scope, isRich, q, i, history) {
  return (
    <div className={'space-y-2.5'}>
      {
        <p className={'text-xs text-slate-500 dark:text-slate-400'}>
          {"To'g'ri variant yonidagi doirani belgilang."}
          {isRich ? " Rasmni bosib o'lchamini o'zgartirish yoki o'chirish mumkin." : ''}
        </p>
      }
      {q.options.map((opt, j) => (
        <div key={j} className={'flex items-start gap-2.5'}>
          {
            <input
              type={'radio'}
              name={`correct-q-${i}`}
              checked={(q.answer ?? 0) === j}
              onChange={() =>
                scope.updateQuestion(i, (item) => ({
                  ...item,
                  answer: j,
                }))
              }
              aria-label={`${i + 1}-savol ${LETTERS[j]} to'g'ri javob`}
              className={'mt-3 h-4 w-4 shrink-0 border-slate-300 text-blue-600 focus:ring-blue-500'}
            />
          }
          {
            <span className={'mt-2.5 w-5 shrink-0 text-xs font-bold text-slate-600 dark:text-slate-300'}>
              {LETTERS[j]}
            </span>
          }
          {view4(scope, isRich, opt, i, j)}
        </div>
      ))}
      {view5(scope, q, i, history)}
    </div>
  );
}
