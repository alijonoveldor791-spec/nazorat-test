// Natija tanlovi, filtrdagi barchasini yig'ish va tasdiqlangan ommaviy o'chirishni boshqaradi.
import { useEffect, useRef, useState } from 'react';
import { adminApi } from '../../../lib/api.js';
import { deleteResultBatch } from '../../../lib/delete-result-batch.js';

export function useResultSelection(scope) {
  [scope.selectedResults, scope.setSelectedResults] = useState(new Map());
  [scope.bulkTargets, scope.setBulkTargets] = useState(null);
  [scope.bulkBusy, scope.setBulkBusy] = useState(false);
  [scope.selectionBusy, scope.setSelectionBusy] = useState(false);
  [scope.bulkProgress, scope.setBulkProgress] = useState('');
  const active = useRef(false);
  const preparing = useRef(false);
  const key = scope.buildQuery(1);
  const currentKey = useRef(key);
  currentKey.current = key;
  useEffect(() => {
    scope.setSelectedResults(new Map());
    if (!active.current) scope.setBulkTargets(null);
  }, [key]);
  scope.selectableResults = scope.rows.filter((row) => row.hasResult !== false);
  scope.toggleResult = (row, checked) => {
    if (row.hasResult === false || active.current) return;
    scope.setSelectedResults((previous) => {
      const next = new Map(previous);
      if (checked) next.set(row.id, row);
      else next.delete(row.id);
      return next;
    });
  };
  scope.togglePageResults = (checked) => {
    scope.setSelectedResults((previous) => {
      const next = new Map(previous);
      for (const row of scope.selectableResults) {
        if (checked) next.set(row.id, row);
        else next.delete(row.id);
      }
      return next;
    });
  };
  scope.selectAllFilteredResults = async () => {
    if (preparing.current || active.current) return;
    preparing.current = true;
    scope.setSelectionBusy(true);
    const requestedKey = key;
    try {
      const rows = (await scope.collectAllFiltered()).filter((row) => row.hasResult !== false);
      if (currentKey.current !== requestedKey) return;
      scope.setSelectedResults(new Map(rows.map((row) => [row.id, row])));
      if (!rows.length) scope.toast("Bu filtrda o'chiriladigan natija yo'q.");
    } catch (error) {
      scope.toast(error.message || "Natijalarni tanlab bo'lmadi.", true);
    } finally {
      preparing.current = false;
      scope.setSelectionBusy(false);
    }
  };
  scope.handleBulkDelete = async () => {
    const targets = scope.bulkTargets;
    if (!targets?.length || active.current) return;
    active.current = true;
    scope.setBulkBusy(true);
    try {
      const { deleted, failed } = await deleteResultBatch(
        targets,
        (id) => adminApi(`results/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        (done, total) => scope.setBulkProgress(`${done} / ${total}`)
      );
      scope.setSelectedResults(new Map(failed.map((row) => [row.id, row])));
      scope.setBulkTargets(null);
      if (deleted.includes(scope.detailRow?.id)) scope.setDetailRow(null);
      if (deleted.length) scope.setAnalysisData(null);
      scope.toast(
        failed.length
          ? `${deleted.length} ta natija o'chirildi. ${failed.length} tasini o'chirish tasdiqlanmadi; ular tanlangan holda qoldi.`
          : `${deleted.length} ta natija o'chirildi.`,
        Boolean(failed.length)
      );
      await Promise.all([scope.loadResults(), scope.loadMetadata()]);
    } finally {
      active.current = false;
      scope.setBulkBusy(false);
      scope.setBulkProgress('');
    }
  };
}
