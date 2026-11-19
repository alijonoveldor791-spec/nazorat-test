// Natija foizi, daraja belgisi va o'lchov chizig'ini bir xil ko'rinishda beradi.
import { resultPerformance } from '../../lib/result-performance.js';
export function ResultIndicator({ result }) {
  const status = resultPerformance(result);
  return (
    <div className={`result-indicator result-indicator-${status.tone}`}>
      <strong>{status.percent === null ? '—' : `${status.percent}%`}</strong>
      <span>{status.label}</span>
      {status.percent !== null && (
        <progress
          max={100}
          value={status.percent}
          aria-label={`Maksimal ballga nisbatan ${status.percent}%`}
        />
      )}
    </div>
  );
}
