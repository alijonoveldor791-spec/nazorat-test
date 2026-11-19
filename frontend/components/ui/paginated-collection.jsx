// Katta ro'yxatdan faqat tanlangan sahifa elementlarini chizadi.
import { useState } from 'react';
export function PaginatedCollection({ items, renderItem, pageSize = 10, alwaysShow = false }) {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(pageSize);
  const [previous, setPrevious] = useState(items);
  if (previous !== items) {
    setPrevious(items);
    if (page !== 1) setPage(1);
  }
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pages);
  const start = (current - 1) * size;
  return (
    <>
      {items.slice(start, start + size).map((item, index) => renderItem(item, start + index))}
      {(alwaysShow || items.length > pageSize) && (
        <div className="collection-pagination">
          <span>
            Sahifa {current} / {pages} · Jami {items.length} ta
          </span>
          <div>
            <label>
              Sahifada{' '}
              <select
                aria-label="Ro'yxat sahifasi hajmi"
                value={size}
                onChange={(e) => {
                  setSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                {[10, 20, 50].map((value) => (
                  <option key={value} value={value}>
                    {value} ta
                  </option>
                ))}
              </select>
            </label>
            <button type="button" disabled={current === 1} onClick={() => setPage(current - 1)}>
              Oldingi
            </button>
            <button type="button" disabled={current === pages} onClick={() => setPage(current + 1)}>
              Keyingi
            </button>
          </div>
        </div>
      )}
    </>
  );
}
