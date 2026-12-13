// Asinxron tugma amalida kutish matni, indikator va takror bosish himoyasini beradi.
import { usePendingAction } from '../../hooks/use-pending-action.js';
import { RefreshCw } from '../icons.js';

export function ActionButton({
  onClick,
  loading = false,
  loadingLabel = 'Bajarilmoqda...',
  disabled,
  children,
  ...props
}) {
  const { pending, run } = usePendingAction(onClick);
  const busy = loading || pending;
  return (
    <button {...props} data-pending-action="true" disabled={disabled || busy} aria-busy={busy} onClick={run}>
      {busy ? (
        <>
          <RefreshCw className="inline-block h-3.5 w-3.5 animate-spin" aria-hidden="true" />{' '}
          <span role="status">{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
