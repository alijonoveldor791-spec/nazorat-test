// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view23 } from './view23.jsx';
export function view24(scope) {
  return (
    <div className={'space-y-4'}>
      {
        <div className={'flex flex-wrap items-end gap-3'}>
          {
            <label className={'flex-1 space-y-1'}>
              {
                <span className={'text-xs font-medium text-slate-700 dark:text-slate-300'}>
                  {'Test nomi'}
                </span>
              }
              {
                <input
                  type={'text'}
                  maxLength={100}
                  value={scope.draftReviewTitle}
                  onChange={(e) => scope.setDraftReviewTitle(e.target.value)}
                  className={
                    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
                  }
                />
              }
            </label>
          }
          {
            <ActionButton
              loadingLabel={'Qayta tuzilmoqda...'}
              type={'button'}
              disabled={scope.draftBusy}
              onClick={scope.handleRegenerateDraft}
              className={
                'rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200'
              }
            >
              {'Testni qayta tuzish'}
            </ActionButton>
          }
        </div>
      }
      {
        <div className={'space-y-3'}>
          {<PaginatedCollection items={scope.draft.questions} renderItem={(q, i) => view23(scope, i, q)} />}
        </div>
      }
    </div>
  );
}
