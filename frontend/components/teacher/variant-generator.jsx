// Variant miqdorini kiritadi va bir generatsiyaga mos Word/Excel fayllarini yuklaydi.
import { NumberInput } from '../ui/number-input.jsx';
import { useState, useRef, useEffect } from 'react';
import { unzipSync } from 'fflate';
import { Modal } from '../ui/modal.jsx';
import { getToken } from '../../lib/api.js';
import { downloadBlob } from '../../lib/format.js';
export function VariantGenerator({ testId, disabled = false }) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState('5');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const controller = useRef(null);
  useEffect(() => () => controller.current?.abort(), []);
  const close = () => {
    controller.current?.abort();
    setOpen(false);
    setBusy(false);
  };
  const generate = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    const request = new AbortController();
    controller.current = request;
    try {
      const response = await fetch(`/api/admin/tests/${encodeURIComponent(testId)}/variants`, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + getToken(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: Number(count) }),
        signal: request.signal,
        cache: 'no-store',
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Generatsiya bajarilmadi.');
      }
      const bytes = new Uint8Array(await response.arrayBuffer());
      const files = unzipSync(bytes);
      if (!files['javoblar-kaliti.xlsx']) throw new Error('Excel kaliti topilmadi.');
      if (!request.signal.aborted)
        setResult({ zip: bytes, keys: files['javoblar-kaliti.xlsx'], count: Number(count) });
    } catch (err) {
      if (!request.signal.aborted) setError(err.message);
    } finally {
      if (!request.signal.aborted) setBusy(false);
    }
  };
  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(true)}
        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
      >
        Variantlar
      </button>
      <Modal
        open={open}
        onClose={close}
        title="Variantlar generatori"
        subtitle="Har bir variant uchun alohida Word, barcha kalitlar uchun bitta Excel jadvali."
      >
        <form onSubmit={generate} className="space-y-4">
          <label className="block space-y-2">
            <span>Variantlar soni (1-30)</span>
            <NumberInput
              min={1}
              max={30}
              required
              value={count}
              disabled={busy}
              onChange={(e) => {
                setCount(e.target.value);
                setResult(null);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mavzu kvotalari saqlanadi. Barcha savollar tanlangan bo'lsa, variantlar savollar yoki javoblar
            tartibi bilan farqlanadi.
          </p>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? 'Tayyorlanmoqda...' : 'Variantlarni yaratish'}
          </button>
          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </form>
        {result && (
          <div className="mt-4 space-y-3" role="status">
            <p>{result.count} ta variant tayyor.</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => downloadBlob('variantlar.zip', new Blob([result.zip]), 'application/zip')}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Word variantlari va kalitlar (ZIP)
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadBlob(
                    'javoblar-kaliti.xlsx',
                    new Blob([result.keys]),
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                  )
                }
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Kalitlarni Excel yuklash
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
