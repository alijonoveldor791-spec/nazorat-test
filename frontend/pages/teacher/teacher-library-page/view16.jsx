// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { NumberInput } from '../../../components/ui/number-input.jsx';

export function view16(scope) {
  return (
    <form onSubmit={scope.handleGeneratePrompt} className={'grid gap-3 sm:grid-cols-2'}>
      {
        <label className={'block space-y-1'}>
          {
            <span className={'text-xs font-medium text-slate-700 dark:text-slate-300'}>
              {'Savollar soni'}
            </span>
          }
          {
            <NumberInput
              min={1}
              max={200}
              value={scope.promptCount}
              onChange={(e) => scope.setPromptCount(Number(e.target.value))}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1'}>
          {<span className={'text-xs font-medium text-slate-700 dark:text-slate-300'}>{'Qiyinlik'}</span>}
          {
            <select
              value={scope.promptLevel}
              onChange={(e) => scope.setPromptLevel(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950'
              }
            >
              {<option value={'Oson'}>{'Oson'}</option>}
              {<option value={"O'rtacha"}>{"O'rtacha"}</option>}
              {<option value={'Qiyin'}>{'Qiyin'}</option>}
            </select>
          }
        </label>
      }
      {
        <button
          type={'submit'}
          className={
            'sm:col-span-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'
          }
        >
          {'Promptni yaratish'}
        </button>
      }
    </form>
  );
}
