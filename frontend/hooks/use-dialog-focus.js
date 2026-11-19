// Modal ochilganda fokusni saqlaydi, Tab aylanishini cheklaydi va yopilganda qaytaradi.
import { useEffect, useRef } from 'react';
const SELECTOR =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]';
export function useDialogFocus(open) {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const previous = document.activeElement;
    const elements = () =>
      [...dialog.querySelectorAll(SELECTOR)].filter((element) => element.getClientRects().length);
    elements()[0]?.focus();
    const trap = (event) => {
      if (event.key !== 'Tab') return;
      const controls = elements();
      const first = controls[0],
        last = controls.at(-1);
      if (!first) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener('keydown', trap);
    return () => {
      dialog.removeEventListener('keydown', trap);
      if (previous?.isConnected) previous.focus();
    };
  }, [open]);
  return dialogRef;
}
