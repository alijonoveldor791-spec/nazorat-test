// React komponenti orqali sahifa ko'rinishi va amallarini boshqaradi.
import { createElement as el } from 'react';
import { Link } from '../../lib/navigation.js';
import { Moon, Sun } from '../icons.js';
import { useTheme } from '../theme-context.jsx';
export function PublicHeader({ ctaLabel = 'Kirish', ctaTo = '/test-kirish', showThemeToggle = false }) {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === 'dark' ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish";
  return (
    <header
      className={
        'sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90'
      }
    >
      {
        <div
          className={
            'mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 md:flex-nowrap'
          }
        >
          {
            <Link
              to={'/'}
              className={
                'font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white'
              }
            >
              {'Nazorat'}
            </Link>
          }
          {
            <nav
              aria-label={'Asosiy navigatsiya'}
              className={
                'hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300'
              }
            >
              {
                <Link
                  to={'/#qadamlar'}
                  className={
                    'whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-white'
                  }
                >
                  {'Qanday ishlaydi'}
                </Link>
              }
              {
                <Link
                  to={'/#imkoniyatlar'}
                  className={
                    'whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-white'
                  }
                >
                  {'Imkoniyatlar'}
                </Link>
              }
              {
                <Link
                  to={'/eski-testlar'}
                  className={
                    'whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-white'
                  }
                >
                  {'Ochiq testlar'}
                </Link>
              }
              {
                <Link
                  to={'/oqituvchi/kirish'}
                  className={
                    'whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-white'
                  }
                >
                  {'Maktab kirishi'}
                </Link>
              }
            </nav>
          }
          {
            <div className={'flex items-center gap-2 shrink-0'}>
              {ctaTo === '/test-kirish' && (
                <Link
                  to="/test-kirish?auth=register"
                  className="rounded-lg border border-slate-300 px-2 py-2 text-xs font-semibold sm:text-sm dark:border-slate-700"
                >
                  Ro'yxatdan o'tish
                </Link>
              )}
              {showThemeToggle && (
                <button
                  type={'button'}
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  title={themeLabel}
                  className={
                    'rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }
                >
                  {el(theme === 'dark' ? Sun : Moon, {
                    className: 'h-5 w-5',
                    'aria-hidden': 'true',
                  })}
                </button>
              )}
              {
                <Link
                  to={ctaTo}
                  className={
                    'inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500'
                  }
                >
                  {ctaLabel}
                </Link>
              }
            </div>
          }
        </div>
      }
    </header>
  );
}
