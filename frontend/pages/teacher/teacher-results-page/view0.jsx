// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { BarChart3, Download, FileSpreadsheet, Printer } from '../../../components/icons.js';
export function view0(scope) {
  return (
    <div className={'flex flex-wrap items-center gap-2 no-print'}>
      {
        <ActionButton
          loadingLabel={'Bajarilmoqda...'}
          type={'button'}
          className={'results-secondary'}
          disabled={scope.loading}
          onClick={() => scope.refresh()}
        >
          {'Yangilash'}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Yuklanmoqda...'}
          type={'button'}
          onClick={scope.openAnalysis}
          disabled={scope.analysisBusy || !scope.testId}
          title={scope.testId ? "Tanlangan filtrlar bo'yicha tahlil" : 'Avval testni tanlang'}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }
        >
          {<BarChart3 className={'h-3.5 w-3.5'} />}
          {<span>{scope.analysisBusy ? 'Yuklanmoqda...' : 'Savollar tahlili'}</span>}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={() => scope.handleExport(false)}
          disabled={scope.exportBusy}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }
        >
          {<Download className={'h-3.5 w-3.5'} />}
          {<span>{'CSV'}</span>}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={() => scope.handleExport(true)}
          disabled={scope.exportBusy}
          className={
            'inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap'
          }
        >
          {<FileSpreadsheet className={'h-3.5 w-3.5'} />}
          {<span>{'Excel (.xlsx)'}</span>}
        </ActionButton>
      }
      {
        <ActionButton
          loadingLabel={'Tayyorlanmoqda...'}
          type={'button'}
          onClick={scope.handlePrint}
          disabled={scope.exportBusy}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }
        >
          {<Printer className={'h-3.5 w-3.5'} />}
          {<span>{'Chop etish'}</span>}
        </ActionButton>
      }
    </div>
  );
}
