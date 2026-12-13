// Saqlangan testlardan ketma-ket fan tanlash va tekshirilgan blokni saqlash formasi.
import './block-builder.css';
import { BlockSourcePicker } from './block-source-picker.jsx';
import { useState } from 'react';
import { adminPost } from '../../../lib/api.js';
export function BlockBuilder({ scope }) {
  const [rows, setRows] = useState(
    Array.from({ length: 5 }, (_, i) => ({ testId: '', count: i < 2 ? 30 : 10 }))
  );
  const [title, setTitle] = useState('Blok test');
  const mode = 'dtm';
  const [classId, setClassId] = useState(''),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  const [draft, setDraft] = useState(null),
    [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const sources = scope.tests.filter(
    (t) => t.testType !== 'block' && t.origin?.type !== 'shared' && t.subject && (t.bankCount || t.count)
  );
  const change = (index, patch) => {
    const next = rows.map((row, i) => (i === index ? { ...row, ...patch } : row));
    const subjectKey = (id) =>
      sources
        .find((test) => test.id === id)
        ?.subject?.trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');
    const seenTests = new Set(),
      seenSubjects = new Set();
    for (let i = 0; i < next.length; i++) {
      const row = next[i];
      if (!row.testId) continue;
      const key = `${i < 2 ? 'specialty' : 'required'}:${subjectKey(row.testId)}`;
      if (seenTests.has(row.testId) || seenSubjects.has(key)) next[i] = { ...row, testId: '' };
      else {
        seenTests.add(row.testId);
        seenSubjects.add(key);
      }
    }
    setRows(next);
    setDraft(null);
    setRequestId(crypto.randomUUID());
    setError('');
  };
  const perform = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (rows.some((row, index) => !row.testId || row.count !== (index < 2 ? 30 : 10)))
        throw new Error(
          'Barcha fanlarni tanlang: mutaxassislik fanlaridan 30 tadan, majburiy fanlardan 10 tadan savol kerak.'
        );
      if (!draft) {
        setDraft(await adminPost('library/block-compose', { sections: rows, mode }));
      } else {
        const target = scope.classes.find((c) => c.id === classId);
        if (!target) throw new Error('Sinf yoki guruhni tanlang.');
        await adminPost('tests', {
          requestId,
          title,
          testType: 'block',
          direction: target.direction || '',
          classIds: [classId],
          questions: draft.questions,
          settings: { scoringMode: mode, timeLimitMin: 0, maxAttempts: 1, showAnswers: false },
          schedule: {},
        });
        setDraft(null);
        setRequestId(crypto.randomUUID());
        scope.toast('Blok test saqlandi.');
        await scope.loadData();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="space-y-4">
      <form onSubmit={perform} className="block-builder-form">
        <h2 className="font-bold">Yuklangan testlardan blok test yig'ish</h2>
        <p>Fan nomi belgilangan oddiy testlardan savollar tasodifiy olinadi. Manba testlar saqlanadi.</p>
        <label className="block">
          Test nomi{' '}
          <input
            required
            maxLength={100}
            value={title}
            disabled={busy}
            onChange={(e) => {
              setTitle(e.target.value);
              setRequestId(crypto.randomUUID());
            }}
          />
        </label>
        <p>
          Ballar avtomatik: 1-mutaxassislik fani 3.1, 2-mutaxassislik fani 2.1, majburiy fanlar 1.1 balldan.
          Jami 189 ball.
        </p>
        <div className="block-builder-grid">
          <div className="block-builder-sources">
            {rows.map((row, index) => (
              <BlockSourcePicker
                key={index}
                row={row}
                index={index}
                rows={rows}
                sources={sources}
                disabled={busy || (index > 0 && rows.slice(0, index).some((r) => !r.testId))}
                onChange={(patch) => change(index, patch)}
              />
            ))}
          </div>
          <aside className="block-builder-summary">
            <h3>Tanlangan testlar</h3>
            <p className="block-muted">{rows.filter((row) => row.testId).length} / 5 ta fan tanlandi</p>
            {rows.map((row, index) => (
              <div className="block-summary-row" key={index}>
                <span>
                  {sources.find((test) => test.id === row.testId)?.subject || `${index + 1}-fan tanlanmagan`}
                </span>
                <strong>{row.testId ? row.count : 0} savol</strong>
              </div>
            ))}
            <div className="block-summary-total">
              <span>Jami savollar</span>
              <strong>{rows.reduce((sum, row) => sum + (row.testId ? row.count : 0), 0)} / 90</strong>
            </div>
            <p>
              Ballar avtomatik hisoblanadi. To'liq blok: <strong>189 ball</strong>.
            </p>
          </aside>
        </div>
        <p>
          DTM rejimida mutaxassislik fanlaridan 30 tadan, majburiy fanlardan 10 tadan savol talab qilinadi.
          Ortiqcha savolli testdan kerakli miqdor tasodifiy tanlanadi.
        </p>
        <label className="block">
          Sinf yoki guruh{' '}
          <select
            required
            value={classId}
            disabled={busy}
            onChange={(e) => {
              setClassId(e.target.value);
              setRequestId(crypto.randomUUID());
            }}
          >
            <option value="">Tanlang</option>
            {scope.classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.direction ? ` / ${c.direction}` : ''}
              </option>
            ))}
          </select>
        </label>
        {error && <p role="alert">{error}</p>}
        {draft && (
          <p role="status">
            {draft.questions.length} ta savol tayyor.{' '}
            {rows.map((r, i) => `${i + 1}-fan: ${r.count}`).join(', ')}. Saqlashni tasdiqlang.
          </p>
        )}
        <button
          className="block-builder-submit"
          type="submit"
          disabled={busy || rows.some((row) => !row.testId)}
        >
          {busy ? 'Bajarilmoqda...' : draft ? 'Blok testni saqlash' : "Yig'ish va tekshirish"}
        </button>
      </form>
    </section>
  );
}
