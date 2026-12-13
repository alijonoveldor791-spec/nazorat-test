// Savollar bazasining tablari va chorak tanlovini URL parametrlari bilan boshqaradi.
import { LibrarySubjects } from './library-subjects.jsx';
import { subjectKey } from '../../../lib/subject-options.js';
import { useEffect } from 'react';
import { useSearchParams } from '../../../lib/navigation.js';
import { libraryStatistics } from '../../../lib/library-statistics.js';
import { LibraryOverview } from './library-overview.jsx';
import { LibraryBreakdown } from './library-breakdown.jsx';
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { view4 } from './view4.jsx';
import { view7 } from './view7.jsx';
import { view12 } from './view12.jsx';
import { view14 } from './view14.jsx';
export function LibraryWorkspace({ scope }) {
  const [params, setParams] = useSearchParams();
  const subject = params.get('subject') || '';
  const matches = (row) => !subject || subjectKey(row.subject) === subjectKey(subject);
  const stats = libraryStatistics(scope.topics.filter(matches), scope.tests.filter(matches));
  useEffect(() => {
    scope.setSubjectFilter(subject);
    scope.setTestPage(1);
  }, [subject]);
  const tab = ['tests', 'quarters', 'bank'].includes(params.get('tab')) ? params.get('tab') : 'tests';
  const requested = params.get('quarter');
  const quarter =
    requested === 'all'
      ? 'all'
      : requested !== null && ['0', '1', '2', '3', '4'].includes(requested)
        ? Number(requested)
        : (stats.quarters.find((row) => row.subjects.length)?.quarter ?? 1);
  useEffect(() => {
    if (tab === 'quarters') scope.setQuarterFilter(quarter === 'all' || !quarter ? '' : String(quarter));
  }, [tab, quarter]);
  const update = (changes) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) next.set(key, String(value));
    setParams(next, { replace: true });
  };
  const selectedScope = {
    ...scope,
    setSubjectFilter: (value) => update({ subject: value }),
    setQuarterFilter: (value) => update({ quarter: value || 'all' }),
  };
  const topicScope = selectedScope;
  const quarterTests = scope.filteredSavedTests.filter((test) => {
    if (quarter === 'all') return true;
    const quarters = [
      ...(test.libraryQuarters || []),
      ...(test.composition?.topics || []).map((row) => row.quarter),
    ]
      .map(Number)
      .filter((value) => [1, 2, 3, 4].includes(value));
    return quarter ? quarters.includes(quarter) : !quarters.length;
  });
  const quarterPages = Math.max(1, Math.ceil(quarterTests.length / scope.testPageSize));
  const quarterPage = Math.min(scope.testPage, quarterPages);
  return (
    <div className="space-y-6">
      <LibraryOverview topics={scope.topics} tests={scope.tests} loading={scope.loading} compact />
      <LibrarySubjects scope={scope} value={subject} onChange={(value) => update({ subject: value })} />
      <nav className="library-main-tabs" aria-label="Savollar bazasi bo'limlari">
        {[
          ['tests', 'Saqlangan testlar', scope.tests.length],
          ['quarters', 'Choraklar va fanlar bazasi', stats.total.questions],
          [
            'bank',
            `${scope.bankAccess.permissions?.view ? '' : '🔒 '}Umumiy tayyor test banki`,
            scope.sharedTests.length,
          ],
        ].map(([key, label, count]) => (
          <button
            type="button"
            key={key}
            aria-current={tab === key ? 'page' : undefined}
            onClick={() => update({ tab: key })}
          >
            {label} <span>{count}</span>
          </button>
        ))}
      </nav>
      {scope.loading ? (
        <LoadingState />
      ) : tab === 'tests' ? (
        view12(selectedScope)
      ) : tab === 'bank' ? (
        view14({ ...scope, sharedTests: scope.sharedTests.filter(matches) })
      ) : (
        <div className="space-y-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bir necha chorakdan tuzilgan test tegishli choraklarda ko'rsatiladi, jami hisobda bir marta
            sanaladi.
          </p>
          <div className="library-quarter-tabs" aria-label="Chorak tanlash">
            <button type="button" aria-pressed={quarter === 'all'} onClick={() => update({ quarter: 'all' })}>
              Barcha choraklar{' '}
              <span>
                {stats.total.questions} savol ? {stats.total.tests} test
              </span>
            </button>
            {stats.quarters.map((row) => (
              <button
                type="button"
                key={row.quarter}
                aria-pressed={quarter === row.quarter}
                onClick={() => {
                  update({ quarter: row.quarter });
                  scope.setQuarterFilter(row.quarter ? String(row.quarter) : '');
                }}
              >
                {row.quarter ? `${row.quarter}-chorak` : 'Choragi belgilanmagan'}{' '}
                <span>
                  {row.questions} savol · {row.tests} test
                </span>
              </button>
            ))}
          </div>
          {quarter === 'all' || stats.quarters.find((row) => row.quarter === quarter)?.subjects.length ? (
            <LibraryBreakdown
              quarters={
                quarter === 'all' ? stats.quarters : stats.quarters.filter((row) => row.quarter === quarter)
              }
            />
          ) : (
            <div className="library-empty">
              Bu chorakda hozircha mavzu yoki testlar yo'q.
              <button
                type="button"
                onClick={() => {
                  scope.setNtQuarter(quarter === 'all' ? 0 : quarter);
                  scope.setNewTopicOpen(true);
                }}
              >
                + Mavzu qo'shish
              </button>
            </div>
          )}
          <div className="grid gap-6 lg:grid-cols-12">
            {view4(topicScope)}
            <aside className="lg:col-span-5">{view7(scope)}</aside>
          </div>
          {view12({
            ...selectedScope,
            savedTestsTitle: 'Chorakdagi saqlangan testlar',
            filteredSavedTests: quarterTests,
            pagedSavedTests: quarterTests.slice(
              (quarterPage - 1) * scope.testPageSize,
              quarterPage * scope.testPageSize
            ),
            savedPages: quarterPages,
            currentSavedPage: quarterPage,
          })}
        </div>
      )}
    </div>
  );
}
