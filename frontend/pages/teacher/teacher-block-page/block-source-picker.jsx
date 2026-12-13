// Fan bo'limi uchun qidiriladigan manba kartalari va savollar miqdorini ko'rsatadi.
import { useState } from 'react';
export function BlockSourcePicker({ row, index, sources, rows, disabled, onChange }) {
  const [query, setQuery] = useState('');
  const selected = sources.find((test) => test.id === row.testId);
  const label = index < 2 ? `${index + 1}-mutaxassislik fani` : `${index - 1}-majburiy fan`;
  const coefficient = index === 0 ? 3.1 : index === 1 ? 2.1 : 1.1;
  const available = sources.filter(
    (test) =>
      (test.id === row.testId || !rows.some((item) => item.testId === test.id)) &&
      (test.id === row.testId ||
        `${test.title} ${test.subject}`.toLowerCase().includes(query.trim().toLowerCase()))
  );
  return (
    <fieldset disabled={disabled} className="block-source-card">
      <legend>{label}</legend>
      <div className="block-source-meta">
        <span>{coefficient} ball / savol</span>
        <strong>{selected ? 'Tanlandi' : 'Test tanlang'}</strong>
      </div>
      {disabled && <p className="block-muted">Avval oldingi fan uchun test tanlang.</p>}
      <input
        type="search"
        aria-label={`${label}: test qidirish`}
        placeholder="Fan yoki test nomini qidiring..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="block-source-list">
        {available.map((test) => (
          <label
            key={test.id}
            className={`block-source-option ${row.testId === test.id ? 'is-selected' : ''}`}
          >
            <input
              type="radio"
              name={`block-source-${index}`}
              required
              checked={row.testId === test.id}
              onChange={() => onChange({ testId: test.id })}
            />
            <span>
              <strong>{test.title}</strong>
              <small>
                {test.subject} / {test.bankCount || test.count} savol
              </small>
            </span>
            {row.testId === test.id && <span aria-hidden="true">Tanlandi</span>}
          </label>
        ))}
        {!available.length && (
          <p className="block-muted">
            Mos test topilmadi. Fan nomi belgilangan oddiy testlarni bazaga qo'shing.
          </p>
        )}
      </div>
      <div className="block-source-count">
        <label>
          Savollar soni
          <input
            required
            type="number"
            min={index < 2 ? 30 : 10}
            max={Math.min(index < 2 ? 30 : 10, selected?.bankCount || selected?.count || 200)}
            value={row.count}
            onChange={(event) => onChange({ count: Number(event.target.value) })}
          />
        </label>
        <strong>{(row.count * coefficient).toFixed(1)} ball</strong>
      </div>
      <p className="block-muted">DTM uchun {index < 2 ? 30 : 10} ta savol tanlanadi.</p>
    </fieldset>
  );
}
