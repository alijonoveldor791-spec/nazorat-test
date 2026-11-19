// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { ConfirmDialog } from '../../../components/ui/modal.jsx';
import { view0 } from './view0.jsx';
import { view1 } from './view1.jsx';
import { view5 } from './view5.jsx';
import { view7 } from './view7.jsx';
export function view8(scope) {
  return (
    <div
      className={
        'exam-protected min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100'
      }
    >
      {
        <div className={'exam-watermark'} aria-hidden={'true'}>
          {scope.state.identity.surname} {scope.state.identity.name}
          {' \u00B7 '}
          {scope.state.identity.studentId || scope.state.attemptId}
        </div>
      }
      {scope.guardBlocked && view0(scope)}
      {
        <header
          inert={scope.guardBlocked || !scope.ownershipReady}
          className={
            'exam-content sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95'
          }
        >
          {
            <div
              className={
                'mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6'
              }
            >
              {
                <div className={'min-w-0'}>
                  {
                    <h1
                      className={
                        'truncate font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white'
                      }
                    >
                      {scope.state.title}
                    </h1>
                  }
                  {scope.activeSubject && (
                    <p className={'text-sm font-semibold text-blue-600 dark:text-blue-400'}>
                      {'Fan: '}
                      {scope.activeSubject}
                    </p>
                  )}
                  {
                    <p className={'truncate text-xs text-slate-500 dark:text-slate-400'}>
                      {scope.state.identity.surname} {scope.state.identity.name}
                      {' \u00B7 '}
                      {scope.state.identity.grade}
                      {' \u00B7 '}
                      {scope.saveStatus}
                    </p>
                  }
                </div>
              }
              {view1(scope)}
            </div>
          }
        </header>
      }
      {
        <main
          inert={scope.guardBlocked || !scope.ownershipReady}
          className={'exam-content mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12'}
        >
          {view5(scope)}
          {
            <aside
              className={`lg:col-span-4 ${scope.mapOpenMobile ? 'block' : 'hidden lg:block'}`}
              aria-label={'Savollar xaritasi'}
            >
              {view7(scope)}
            </aside>
          }
        </main>
      }
      {
        <ConfirmDialog
          open={scope.confirmFinish}
          onClose={() => scope.setConfirmFinish(false)}
          onConfirm={() => scope.submitFinal(false)}
          title={'Test yakunlansinmi?'}
          description={
            scope.unansweredCount > 0
              ? `${scope.unansweredCount} ta savol javobsiz qolgan. Baribir yakunlab yuborilsinmi?`
              : 'Barcha javoblar tayyor. Natijani yuborasizmi?'
          }
          confirmLabel={'Yakunlash'}
          cancelLabel={'Testga qaytish'}
          loading={scope.sending}
        />
      }
    </div>
  );
}
