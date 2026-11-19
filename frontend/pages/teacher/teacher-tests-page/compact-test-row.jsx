// Testning ixcham qatori va mavjud tahrir, kod hamda boshqa amallarini ko'rsatadi.
import { Link } from '../../../lib/navigation.js';
import { view8 } from './view8.jsx';
import { view6 } from './view6.jsx';
export function CompactTestRow({ scope, test, regularNames, groupNames, qCount }) {
  const labels = { active: 'Faol', paused: "To'xtatilgan", scheduled: 'Jadvalda', ended: 'Yakunlangan' };
  return (
    <article className="compact-test-row rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="compact-test-main">
        <input
          type="checkbox"
          aria-label={`${test.title} tanlash`}
          checked={scope.selectedIds.has(test.id)}
          onChange={() =>
            scope.setSelectedIds((previous) => {
              const next = new Set(previous);
              next.has(test.id) ? next.delete(test.id) : next.add(test.id);
              return next;
            })
          }
        />
        <div className="compact-test-info">
          <h3>{test.title}</h3>
          <p>
            {test.subject || 'Fan belgilanmagan'} · {qCount} savol ·{' '}
            {test.settings?.timeLimitMin ? `${test.settings.timeLimitMin} daqiqa` : 'Vaqt cheklanmagan'}
            {regularNames || groupNames ? ` · ${regularNames || groupNames}` : ''}
          </p>
        </div>
        <span className={test.active ? 'library-badge-active' : 'library-badge-draft'}>
          {labels[test.status] || (test.active ? 'Faol' : "To'xtatilgan")}
        </span>
        <Link className="compact-test-edit" to={`/oqituvchi/test-tahrir?id=${encodeURIComponent(test.id)}`}>
          Tahrirlash
        </Link>
      </div>
      <details className="compact-test-details">
        <summary>Kod va boshqa amallar</summary>
        {test.testCode && view6(scope, test)}
        {view8(scope, test)}
      </details>
    </article>
  );
}
