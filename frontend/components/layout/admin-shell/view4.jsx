// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { view3 } from './view3.jsx';
export function view4(scope) {
  return (
    <div className={'min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:flex'}>
      {
        <aside
          id="admin-sidebar"
          className={`hidden w-64 shrink-0 border-r border-slate-200 ${scope.collapsed ? '' : 'lg:block'} dark:border-slate-800`}
        >
          {<div className={'sticky top-0 h-screen overflow-y-auto'}>{scope.sidebarContent}</div>}
        </aside>
      }
      {scope.mobileOpen && (
        <div className={'fixed inset-0 z-50 flex lg:hidden'}>
          {<div className={'fixed inset-0 bg-slate-950/60'} onClick={() => scope.setMobileOpen(false)} />}
          {
            <aside
              className={
                'relative z-10 w-72 max-w-[85vw] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }
            >
              {scope.sidebarContent}
            </aside>
          }
        </div>
      )}
      {
        <div className={'flex min-w-0 flex-1 flex-col'}>
          {
            <header
              className={
                'sticky top-0 z-30 border-b border-slate-200 bg-white/90 py-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 no-print'
              }
            >
              {view3(scope)}
            </header>
          }
          {<main className={'workspace-container flex-1 py-6'}>{scope.children}</main>}
        </div>
      }
    </div>
  );
}
