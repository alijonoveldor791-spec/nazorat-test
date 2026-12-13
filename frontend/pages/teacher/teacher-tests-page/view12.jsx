// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { Fragment } from 'react';
import { FilePlus2 } from '../../../components/icons.js';
import { AdminShell } from '../../../components/layout/admin-shell.js';
import { ConfirmDialog, Modal } from '../../../components/ui/modal.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view0 } from './view0.jsx';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
import { view9 } from './view9.jsx';
import { view11 } from './view11.jsx';
export function view12(scope) {
  return (
    <AdminShell
      session={scope.session}
      title={'Testlar'}
      subtitle={'Savollarni tayyorlang, sinflarni biriktiring va vaqtni belgilang.'}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type={'button'}
            onClick={() => scope.navigate('/oqituvchi/test-tahrir')}
            className={
              'inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0'
            }
          >
            {<FilePlus2 className={'h-4 w-4'} />}
            {<span>{'Yangi test'}</span>}
          </button>
        </div>
      }
    >
      {
        <div className={'space-y-5'}>
          {view0(scope)}
          {
            <div className={'flex flex-wrap items-center justify-between gap-3'}>
              {view1(scope)}
              {view2(scope)}
            </div>
          }
          {scope.loading ? (
            <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
          ) : scope.visibleTests.length === 0 ? (
            <EmptyState
              title={'Test topilmadi'}
              description={"Yangi test yarating yoki qidiruv/filtrlarni o'zgartiring."}
            />
          ) : (
            view9(scope)
          )}
        </div>
      }
      {
        <Modal
          open={Boolean(scope.assignTestItem)}
          busy={scope.assigning}
          onClose={() => !scope.assigning && scope.setAssignTestItem(null)}
          title={'Sinf yoki guruh biriktirish'}
          footer={
            <Fragment>
              {
                <button
                  type={'button'}
                  disabled={scope.assigning}
                  onClick={() => scope.setAssignTestItem(null)}
                  className={
                    'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200'
                  }
                >
                  {'Bekor qilish'}
                </button>
              }
              {
                <ActionButton
                  loading={scope.assigning}
                  loadingLabel="Biriktirilmoqda..."
                  type={'submit'}
                  form={'assign-test-form'}
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'
                  }
                >
                  {'Biriktirish'}
                </ActionButton>
              }
            </Fragment>
          }
        >
          {view11(scope)}
        </Modal>
      }
      {
        <ConfirmDialog
          open={Boolean(scope.deleteTarget)}
          onClose={() => scope.setDeleteTarget(null)}
          onConfirm={scope.handleDeleteOne}
          title={"Test o'chirilsinmi?"}
          message={'Eski natijalar saqlanadi. Boshlangan urinishlar yuborilmaydi.'}
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
      {
        <ConfirmDialog
          open={scope.bulkDeleteOpen}
          onClose={() => scope.setBulkDeleteOpen(false)}
          onConfirm={scope.handleBulkDelete}
          title={"Tanlangan testlar o'chirilsinmi?"}
          message={`${scope.selectedIds.size} ta test o'chiriladi. Eski natijalar saqlanadi.`}
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
      {
        <ConfirmDialog
          open={Boolean(scope.codeConfirm)}
          onClose={() => scope.setCodeConfirm(null)}
          onConfirm={() =>
            scope.codeConfirm
              ? scope.handleCodeAction(scope.codeConfirm.test, scope.codeConfirm.action)
              : undefined
          }
          title={scope.codeConfirm?.action === 'revoke' ? 'Kod bekor qilinsinmi?' : 'Yangi kod yaratilsinmi?'}
          message={
            scope.codeConfirm?.action === 'revoke'
              ? "Yangi urinishlar yopiladi. Boshlangan urinishlarning muddati o'zgarmaydi."
              : "Oldingi kod qayta ishlamaydi. Yangi kod barcha qatnashchilar uchun umumiy bo'ladi."
          }
          confirmLabel={scope.codeConfirm?.action === 'revoke' ? 'Bekor qilish' : 'Yaratish'}
          danger={scope.codeConfirm?.action === 'revoke'}
        />
      }
    </AdminShell>
  );
}
