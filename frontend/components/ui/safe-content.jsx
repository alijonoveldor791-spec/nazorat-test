// React komponenti orqali sahifa ko'rinishi va amallarini boshqaradi.

import { useEffect, useMemo, useRef } from 'react';
import { renderMathInElement, sanitizeRichHtml } from '../../lib/content.js';
export function SafeContent({ value, content, format, inline = false, className = '' }) {
  const text = value ?? content ?? '';
  const hostRef = useRef(null);
  const richHtml = useMemo(
    () => (format === 'rich-html-v1' ? sanitizeRichHtml(text, format) : null),
    [text, format]
  );
  useEffect(() => {
    if (richHtml && hostRef.current) {
      renderMathInElement(hostRef.current);
    }
  }, [richHtml]);
  if (richHtml !== null) {
    return (
      <div
        ref={hostRef}
        className={`rich-content break-words ${inline ? 'inline-block align-top' : ''} ${className}`}
        dangerouslySetInnerHTML={{
          __html: richHtml,
        }}
      />
    );
  }
  return <span className={`whitespace-pre-wrap break-words ${className}`}>{text}</span>;
}
