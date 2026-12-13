// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
import { LibraryWorkspace } from './library-workspace.jsx';
import { LibraryCreateTest } from './library-create-test.jsx';
import { Fragment } from 'react';
import { Plus, RefreshCw } from '../../../components/icons.js';
import { AdminShell } from '../../../components/layout/admin-shell.js';
import { ConfirmDialog, Modal } from '../../../components/ui/modal.jsx';
import { view15 } from './view15.jsx';
import { view17 } from './view17.jsx';
import { view20 } from './view20.jsx';
import { view22 } from './view22.jsx';
import { view24 } from './view24.jsx';
import { view26 } from './view26.jsx';
import { view27 } from './view27.jsx';
export function view28(scope) {
  return (
    <AdminShell
      session={scope.session}
      title={'Savollar bazasi'}
      subtitle={'Maktab mavzulari, chorak testlari va tayyor bankni boshqarish.'}
      actions={
        <div className={'flex flex-wrap items-center gap-2'}>
          <button
            type="button"
            onClick={() => scope.setCreateTestOpen(true)}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Test yaratish
          </button>
          {
            <ActionButton
              loadingLabel={'Yuklanmoqda...'}
              type={'button'}
              onClick={scope.loadData}
              disabled={scope.loading}
              className={
                'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }
            >
              {<RefreshCw className={scope.loading ? 'h-3.5 w-3.5 animate-spin' : 'h-3.5 w-3.5'} />}
              {<span>{'Yangilash'}</span>}
            </ActionButton>
          }
          {
            <button
              type={'button'}
              onClick={() => {
                scope.setNtSubject(scope.subjectFilter);
                scope.setNewTopicOpen(true);
              }}
              className={
                'inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap'
              }
            >
              {<Plus className={'h-4 w-4'} />}
              {<span>{'Yangi mavzu'}</span>}
            </button>
          }
        </div>
      }
    >
      <LibraryWorkspace scope={scope} />
      {scope.createTestOpen && (
        <LibraryCreateTest
          subject={scope.subjectFilter}
          toast={scope.toast}
          onClose={() => scope.setCreateTestOpen(false)}
          onSaved={() => {
            scope.setCreateTestOpen(false);
            scope.loadData();
          }}
        />
      )}
      {
        <Modal
          open={scope.newTopicOpen}
          busy={scope.creatingTopic}
          onClose={() => !scope.creatingTopic && scope.setNewTopicOpen(false)}
          title={'Yangi mavzu'}
          footer={
            <Fragment>
              {
                <button
                  type={'button'}
                  disabled={scope.creatingTopic}
                  onClick={() => scope.setNewTopicOpen(false)}
                  className={
                    'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-700'
                  }
                >
                  {'Bekor qilish'}
                </button>
              }
              {
                <ActionButton
                  loading={scope.creatingTopic}
                  loadingLabel="Yaratilmoqda..."
                  type={'submit'}
                  form={'new-topic-form'}
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'
                  }
                >
                  {'Yaratish'}
                </ActionButton>
              }
            </Fragment>
          }
        >
          {view15(scope)}
        </Modal>
      }
      {
        <Modal
          open={Boolean(scope.promptTopic)}
          onClose={() => scope.setPromptTopic(null)}
          title={'AI Prompt tayyorlash'}
        >
          {scope.promptTopic && view17(scope)}
        </Modal>
      }
      {view20(scope)}
      {view22(scope)}
      {
        <Modal
          open={Boolean(scope.draft)}
          onClose={() => scope.setDraft(null)}
          title={'Test qoralamasi'}
          subtitle={`Jami ${scope.draft?.questions.length ?? 0} ta savol; ro'yxat sahifalab ko'rsatiladi`}
          size={'lg'}
          footer={
            <Fragment>
              {
                <button
                  type={'button'}
                  onClick={() => scope.setDraft(null)}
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
                  disabled={scope.draftBusy}
                  onClick={scope.handleSaveDraft}
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50'
                  }
                >
                  {'Qoralamani saqlash'}
                </ActionButton>
              }
            </Fragment>
          }
        >
          {scope.draft && view24(scope)}
        </Modal>
      }
      {
        <Modal
          open={Boolean(scope.publishTestId)}
          busy={scope.publishing}
          onClose={() => !scope.publishing && scope.setPublishTestId(null)}
          title={'Onlayn berish'}
          footer={
            <Fragment>
              {
                <button
                  type={'button'}
                  disabled={scope.publishing}
                  onClick={() => scope.setPublishTestId(null)}
                  className={
                    'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-700'
                  }
                >
                  {'Bekor qilish'}
                </button>
              }
              {
                <ActionButton
                  loading={scope.publishing}
                  loadingLabel="Faollashtirilmoqda..."
                  type={'submit'}
                  form={'publish-online-form'}
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'
                  }
                >
                  {'Faollashtirish'}
                </ActionButton>
              }
            </Fragment>
          }
        >
          {view26(scope)}
        </Modal>
      }
      {view27(scope)}
      <ConfirmDialog
        open={Boolean(scope.deleteTopic)}
        onClose={() => scope.setDeleteTopic(null)}
        onConfirm={scope.handleDeleteTopic}
        title={"Mavzuni o'chirish"}
        message={`"${scope.deleteTopic?.name || ''}" mavzusi va undagi ${scope.deleteTopic?.count || 0} ta savol o'chiriladi. Avval tuzilgan testlar va natijalar saqlanadi. Davom etasizmi?`}
        confirmLabel="O'chirish"
        danger
        loading={scope.deleteTopicBusy}
      />
      {
        <ConfirmDialog
          open={Boolean(scope.deleteTestId)}
          onClose={() => scope.setDeleteTestId(null)}
          onConfirm={scope.handleDeleteSavedTest}
          title={"Testni o'chirish"}
          message={"Test o'chiriladi. Davom etasizmi?"}
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
    </AdminShell>
  );
}
