// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Menu } from '../../icons.js';
export function view3(scope) {
  return (
    <div className={'workspace-container flex flex-wrap items-center justify-between gap-4'}>
      {
        <div className={'flex items-center gap-3 min-w-0'}>
          {
            <button
              type={'button'}
              onClick={scope.toggleSidebar}
              className={
                'rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
              }
              aria-label={'Yon menyuni ochish yoki yopish'}
              aria-expanded={scope.mobileOpen || !scope.collapsed}
              aria-controls="admin-sidebar"
            >
              {<Menu className={'h-5 w-5'} />}
            </button>
          }
          {
            <div className={'min-w-0'}>
              {
                <h1
                  className={
                    'text-xl font-bold tracking-tight text-slate-900 truncate sm:text-2xl dark:text-white'
                  }
                >
                  {scope.title}
                </h1>
              }
              {scope.subtitle && (
                <p className={'text-xs text-slate-500 truncate sm:text-sm dark:text-slate-400'}>
                  {scope.subtitle}
                </p>
              )}
            </div>
          }
        </div>
      }
      {scope.actions && (
        <div className={'admin-page-actions flex flex-wrap items-center gap-2.5 shrink-0'}>
          {scope.actions}
        </div>
      )}
    </div>
  );
}
