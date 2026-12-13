// Natijalar jadvalida tanlov soni va ommaviy o'chirish amallarini ko'rsatadi.
import { ActionButton } from '../../../components/ui/action-button.jsx';
export function ResultSelection({ scope }) {
  const busy = scope.bulkBusy || scope.selectionBusy || scope.loading;
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 no-print" aria-busy={scope.selectionBusy}>
      <span className="text-sm" role="status">
        Tanlangan: {scope.selectedResults.size} ta natija
      </span>
      <ActionButton
        loadingLabel={'Bajarilmoqda...'}
        type="button"
        className="results-secondary"
        disabled={busy || !scope.total}
        onClick={scope.selectAllFilteredResults}
      >
        {scope.selectionBusy ? 'Tanlanmoqda...' : 'Filtrdagi barchasini tanlash'}
      </ActionButton>
      <button
        type="button"
        className="results-secondary"
        disabled={busy || !scope.selectedResults.size}
        onClick={() => scope.setSelectedResults(new Map())}
      >
        Tanlovni tozalash
      </button>
      <button
        type="button"
        disabled={busy || !scope.selectedResults.size}
        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
        onClick={() => scope.setBulkTargets([...scope.selectedResults.values()])}
      >
        Tanlanganlarni o'chirish
      </button>
      <span className="text-xs text-slate-500 dark:text-slate-400">Faqat saqlangan natijalar tanlanadi.</span>
    </div>
  );
}
