// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { Modal } from '../../../components/ui/modal.jsx';
import { QuestionEditorList } from '../../../components/teacher/question-editor-list.js';
import { view19 } from './view19.jsx';
export function view20(scope) {
  return (
    <Modal
      open={Boolean(scope.inspectTopicData)}
      onClose={() => {
        scope.setInspectTopicData(null);
        scope.setEditingQuestion(null);
      }}
      title={scope.inspectTopicData ? scope.inspectTopicData.name : ''}
      size={'lg'}
    >
      {scope.inspectTopicData && !scope.editingQuestion && view19(scope)}
      {scope.editingQuestion && (
        <div className={'space-y-4'}>
          {
            <QuestionEditorList
              questions={[scope.editingQuestion]}
              allowAdd={false}
              onChange={(next) => scope.setEditingQuestion(next[0] || null)}
            />
          }
          {
            <div className={'flex justify-end gap-2'}>
              {
                <button
                  type={'button'}
                  onClick={() => scope.setEditingQuestion(null)}
                  className={
                    'rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-700'
                  }
                >
                  {'Orqaga'}
                </button>
              }
              {
                <ActionButton
                  loadingLabel={'Saqlanmoqda...'}
                  type={'button'}
                  onClick={scope.handleSaveEditedTopicQuestion}
                  className={
                    'rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'
                  }
                >
                  {'Saqlash'}
                </ActionButton>
              }
            </div>
          }
        </div>
      )}
    </Modal>
  );
}
