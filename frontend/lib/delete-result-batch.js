// Natijalarni cheklangan parallel so'rovlar bilan o'chirib, qisman xatolarni qaytaradi.
export async function deleteResultBatch(rows, remove, onProgress = () => {}) {
  const pending = [
    ...new Map(rows.filter((row) => row.id && row.hasResult !== false).map((row) => [row.id, row])).values(),
  ];
  const deleted = [],
    failed = [];
  let cursor = 0,
    stopped = false,
    completed = 0;
  const worker = async () => {
    while (cursor < pending.length) {
      const row = pending[cursor++];
      if (stopped) {
        failed.push(row);
        continue;
      }
      try {
        await remove(row.id);
        deleted.push(row.id);
      } catch (error) {
        failed.push(row);
        if ([401, 403].includes(error.status)) stopped = true;
      }
      onProgress(++completed, pending.length);
    }
  };
  await Promise.all(Array.from({ length: Math.min(3, pending.length) }, worker));
  return { deleted, failed };
}
