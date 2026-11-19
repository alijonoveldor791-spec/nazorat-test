// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Search } from '../../../components/icons.js';
import { STATUS_OPTIONS, needsTest } from './result-status.js';
export function view2(scope) {
  return (
    <div
      className={
        'flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 no-print'
      }
    >
      {
        <div className={'relative min-w-[200px] flex-1'}>
          {
            <Search
              className={
                'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'
              }
            />
          }
          {
            <input
              type={'search'}
              value={scope.search}
              onChange={(e) => {
                scope.setSearch(e.target.value);
                scope.setPage(1);
              }}
              placeholder={"Ism, familiya yoki sinf bo'yicha..."}
              aria-label={'Natija qidirish'}
              className={
                'w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </div>
      }
      {
        <select
          value={scope.testId}
          onChange={(e) => {
            scope.selectTest(e.target.value);
          }}
          aria-label={'Test filtri'}
          className={
            'max-w-[220px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
          }
        >
          {<option value={''}>{'Barcha testlar'}</option>}
          {scope.testOptions.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      }
      {
        <select
          value={scope.classId}
          onChange={(e) => {
            scope.setClassId(e.target.value);
            scope.setPage(1);
          }}
          aria-label={'Sinf filtri'}
          className={
            'rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
          }
        >
          {<option value={''}>{'Barcha sinflar va guruhlar'}</option>}
          {scope.classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      }
      {
        <select
          value={scope.sort}
          onChange={(e) => {
            scope.setSort(e.target.value);
            scope.setPage(1);
          }}
          aria-label={'Saralash'}
          className={
            'rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
          }
        >
          {<option value={'time'}>{'Yangi topshirilgan'}</option>}
          {<option value={'time-asc'}>{'Oldin topshirilgan'}</option>}
          {<option value={'score'}>{'Yuqori foiz'}</option>}
          {<option value={'score-asc'}>{'Past foiz'}</option>}
          {<option value={'name'}>{"Familiya bo'yicha"}</option>}
        </select>
      }
      {
        <label className={'results-status-filter'}>
          {<span>{'Topshirish holati'}</span>}
          {
            <select
              value={scope.status}
              aria-label={'Topshirish holati'}
              onChange={(event) => {
                scope.setStatus(event.target.value);
                scope.setPage(1);
              }}
            >
              {STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value} disabled={needsTest(value) && !scope.testId}>
                  {label}
                </option>
              ))}
            </select>
          }
          {!scope.testId && <small>{"Boshlamaganlarni ko'rish uchun test tanlang."}</small>}
        </label>
      }
      {
        <button type={'button'} className={'results-secondary'} onClick={scope.resetFilters}>
          {'Filtrlarni tozalash'}
        </button>
      }
    </div>
  );
}
