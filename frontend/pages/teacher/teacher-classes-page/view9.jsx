// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { Fragment } from 'react';
import { Plus } from '../../../components/icons.js';
import { AdminShell } from '../../../components/layout/admin-shell.js';
import { ConfirmDialog, Modal } from '../../../components/ui/modal.jsx';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view0 } from './view0.jsx';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
import { view5 } from './view5.jsx';
import { view6 } from './view6.jsx';
import { view7 } from './view7.jsx';
import { view8 } from './view8.jsx';
export function view9(scope) {
  return (
    <AdminShell
      session={scope.session}
      title={'Sinflar va guruhlar'}
      subtitle={"Sinf ro'yxatlari, shaxsiy kodlar va topshirish holatini boshqaring."}
      actions={
        <button
          type={'button'}
          onClick={() => scope.openEditor()}
          className={
            'inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0'
          }
        >
          {<Plus className={'h-4 w-4'} />}
          {<span>{"Sinf yoki guruh qo'shish"}</span>}
        </button>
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
          ) : scope.visibleClasses.length === 0 ? (
            <EmptyState
              title={'Sinf yoki guruh topilmadi'}
              description={
                scope.classes.length === 0
                  ? "Birinchi sinf yoki guruhingizni qo'shing."
                  : "Qidiruvni yoki filtrlarni o'zgartiring."
              }
            />
          ) : (
            view5(scope)
          )}
        </div>
      }
      {
        <Modal
          open={scope.editorOpen}
          onClose={() => {
            if (!scope.directionBusy && !scope.saving) scope.setEditorOpen(false);
          }}
          title={
            scope.editingClass
              ? scope.formKind === 'group'
                ? 'Guruhni tahrirlash'
                : 'Sinfni tahrirlash'
              : "Sinf yoki guruh qo'shish"
          }
          footer={
            <Fragment>
              {
                <button
                  type={'button'}
                  disabled={scope.directionBusy || scope.saving}
                  onClick={() => scope.setEditorOpen(false)}
                  className={
                    'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                  }
                >
                  {'Bekor qilish'}
                </button>
              }
              {
                <button
                  type={'submit'}
                  form={'class-editor-form'}
                  disabled={
                    scope.saving ||
                    scope.directionBusy ||
                    (scope.formKind === 'group' && scope.newDirectionOpen)
                  }
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60'
                  }
                >
                  {scope.saving ? 'Saqlanmoqda...' : 'Saqlash'}
                </button>
              }
            </Fragment>
          }
        >
          {view6(scope)}
        </Modal>
      }
      {
        <Modal
          open={Boolean(scope.codesModalClass)}
          onClose={() => scope.setCodesModalClass(null)}
          title={scope.codesModalClass ? `${scope.codesModalClass.name} — shaxsiy kirish kodlari` : ''}
        >
          {scope.codesModalClass && (
            <div className={'space-y-4'}>
              {
                <p className={'text-xs text-slate-600 dark:text-slate-300'}>
                  {"Har bir kodni faqat tegishli o'quvchiga bering. Umumiy guruhga yubormang."}
                </p>
              }
              {(scope.codesModalClass.students || []).length === 0 ? (
                <EmptyState title={"O'quvchilar yo'q"} description={"Avval sinf ro'yxatini kiriting."} />
              ) : (
                <div className={'overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800'}>
                  {view7(scope)}
                </div>
              )}
            </div>
          )}
        </Modal>
      }
      {
        <Modal
          open={Boolean(scope.progressModalClass)}
          onClose={() => scope.setProgressModalClass(null)}
          title={scope.progressModalClass ? `${scope.progressModalClass.name} — topshirish holati` : ''}
          size={'lg'}
        >
          {scope.progressModalClass && (
            <div className={'space-y-4'}>
              {scope.progressStats.length === 0 ? (
                <EmptyState
                  title={"Biriktirilgan test yo'q"}
                  description={'Bu sinfga hali hech qanday test biriktirilmagan.'}
                />
              ) : (
                scope.progressStats.map((row) => view8(scope, row))
              )}
            </div>
          )}
        </Modal>
      }
      {
        <ConfirmDialog
          open={Boolean(scope.deleteTarget)}
          onClose={() => scope.setDeleteTarget(null)}
          onConfirm={scope.handleDeleteOne}
          title={"Sinf o'chirilsinmi?"}
          message={
            scope.deleteTarget
              ? `${scope.tests.filter((t) => t.classIds.includes(scope.deleteTarget.id)).length} ta test shu sinfga biriktirilgan. Sinf testlardan olinadi, eski natijalar saqlanadi.`
              : ''
          }
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
      {
        <ConfirmDialog
          open={scope.bulkDeleteOpen}
          onClose={() => scope.setBulkDeleteOpen(false)}
          onConfirm={scope.handleBulkDelete}
          title={"Tanlangan sinflar o'chirilsinmi?"}
          message={`${scope.selectedIds.size} ta sinf yoki guruh o'chiriladi. Eski natijalar saqlanadi.`}
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
    </AdminShell>
  );
}
