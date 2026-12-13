// Katta ro'yxatning sahifalangan ko'rinishini yaratadi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { Fragment } from 'react';
import { Modal } from '../../../components/ui/modal.jsx';
import { SafeContent } from '../../../components/ui/safe-content.jsx';
import { LETTERS } from './shared.js';
import { view3 } from './view3.jsx';
export function view4(scope) {
  return (
    <Modal
      open={Boolean(scope.reviewItem)}
      onClose={() => scope.setReviewItem(null)}
      title={"Tayyor testni ko'rib chiqish"}
      size={'lg'}
      footer={
        <Fragment>
          {
            <button
              type={'button'}
              onClick={() => scope.setReviewItem(null)}
              className={
                'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-700'
              }
            >
              {'Bekor qilish'}
            </button>
          }
          {
            <ActionButton
              loadingLabel={'Saqlanmoqda...'}
              type={'button'}
              disabled={scope.reviewBusy}
              onClick={scope.handleSaveReview}
              className={
                'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60'
              }
            >
              {scope.reviewBusy ? 'Saqlanmoqda...' : 'Saqlash'}
            </ActionButton>
          }
        </Fragment>
      }
    >
      {scope.reviewItem && (
        <div className={'space-y-5'}>
          {view3(scope)}
          {
            <div className={'space-y-3'}>
              {
                <PaginatedCollection
                  items={scope.reviewItem.questions}
                  renderItem={(q, i) => (
                    <div
                      key={i}
                      className={
                        'rounded-xl border border-slate-200 p-4 text-sm space-y-1.5 dark:border-slate-800'
                      }
                    >
                      {
                        <div className={'font-semibold text-slate-900 dark:text-white'}>
                          {i + 1}
                          {'. '}
                          {<SafeContent content={q.q} format={q.contentFormat} inline={true} />}
                        </div>
                      }
                      {q.options.map((opt, j) => (
                        <p
                          key={j}
                          className={`text-xs ${q.answer === j ? 'font-semibold text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}`}
                        >
                          {q.answer === j ? "To'g'ri: " : ''}
                          {LETTERS[j]}
                          {'. '}
                          {<SafeContent content={opt} format={q.contentFormat} inline={true} />}
                        </p>
                      ))}
                    </div>
                  )}
                />
              }
            </div>
          }
        </div>
      )}
    </Modal>
  );
}
