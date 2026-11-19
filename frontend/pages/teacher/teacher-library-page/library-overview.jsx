// Bazaning jami va chorak/fan bo'yicha ochiq ko'rinadigan statistikasini chiqaradi.
import { LibraryBreakdown } from './library-breakdown.jsx';
import { BookOpen, List, FileText, Archive, CheckCircle2 } from '../../../components/icons.js';
import { useMemo } from 'react';
import { libraryStatistics } from '../../../lib/library-statistics.js';
export function LibraryOverview({ topics, tests, loading, compact = false }) {
  const stats = useMemo(() => libraryStatistics(topics, tests), [topics, tests]);
  const cards = [
    ['Fanlar', stats.total.subjects],
    ['Mavzular', stats.total.topics],
    ['Bazadagi savollar', stats.total.questions],
    ['Saqlangan testlar', stats.total.tests],
    ['Faol testlar', stats.total.active],
  ];
  return (
    <section aria-label="Baza statistikasi" className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map(([label, value], index) => (
          <div
            key={label}
            className={`rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 ${index === 4 ? 'library-active-stat' : ''}`}
          >
            <p className="library-stat-label text-xs font-medium text-slate-500 dark:text-slate-400">
              {[BookOpen, List, FileText, Archive, CheckCircle2].map((Icon, i) =>
                i === index ? <Icon key={i} className="h-4 w-4" /> : null
              )}
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {loading ? '...' : value}
            </p>
          </div>
        ))}
      </div>
      {!compact && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h2 className="text-lg font-semibold">Choraklar va fanlar bo'yicha baza</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Butun maktab bazasi hisoblanadi. Bir necha chorakdan tuzilgan test har tegishli chorakda
            ko'rsatiladi; jami hisobda bir marta sanaladi.
          </p>
          {loading ? (
            <p role="status">Statistika yuklanmoqda...</p>
          ) : (
            <LibraryBreakdown quarters={stats.quarters} />
          )}
        </div>
      )}
    </section>
  );
}
