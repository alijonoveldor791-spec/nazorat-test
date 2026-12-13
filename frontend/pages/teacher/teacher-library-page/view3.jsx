// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { Check, FileUp, Plus, Sparkles, Trash2 } from '../../../components/icons.js';
export function view3(scope, chosen, topic) {
  return (
    <div
      className={
        'mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800'
      }
    >
      {
        <button
          type={'button'}
          disabled={chosen || !topic.count}
          onClick={() => scope.handleSelectTopic(topic)}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${chosen ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-white dark:text-slate-900'}`}
        >
          {chosen ? <Check className={'h-3.5 w-3.5'} /> : <Plus className={'h-3.5 w-3.5'} />}
          {<span>{chosen ? 'Tanlangan' : 'Tanlash'}</span>}
        </button>
      }
      {
        <ActionButton
          loadingLabel={'Yuklanmoqda...'}
          type={'button'}
          onClick={() => scope.openImportModal(topic)}
          className={
            'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<FileUp className={'h-3.5 w-3.5'} />}
          {<span>{"Word qo'shish"}</span>}
        </ActionButton>
      }
      {
        <button
          type={'button'}
          onClick={() => {
            scope.setPromptTopic(topic);
            scope.setGeneratedPrompt('');
          }}
          className={
            'inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }
        >
          {<Sparkles className={'h-3.5 w-3.5'} />}
          {<span>{'Prompt tayyorlash'}</span>}
        </button>
      }
      <button
        type="button"
        onClick={() => scope.setDeleteTopic(topic)}
        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
      >
        <Trash2 className="h-3.5 w-3.5" />
        O'chirish
      </button>
    </div>
  );
}
