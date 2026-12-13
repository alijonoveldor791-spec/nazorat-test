// Ixcham amallar menyusini tashqariga bosish va Escape bilan yopadi.
import { useEffect, useRef, useState, useId } from 'react';
export function ActionMenu({ label, children }) {
  const [open, setOpen] = useState(false);
  const host = useRef(null),
    trigger = useRef(null),
    id = useId();
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!host.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <div className="library-action-menu" ref={host}>
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      {open && (
        <div
          id={id}
          className="library-action-popover"
          onClick={(event) => {
            const button = event.target.closest('button');
            if (button && !button.hasAttribute('data-pending-action')) setOpen(false);
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
