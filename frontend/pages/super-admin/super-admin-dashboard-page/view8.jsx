// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { ActionButton } from '../../../components/ui/action-button.jsx';

import { RefreshCw } from '../../../components/icons.js';
import { AdminShell } from '../../../components/layout/admin-shell.js';
import { ConfirmDialog } from '../../../components/ui/modal.jsx';
import { formatDateTime } from '../../../lib/format.js';
import { view7 } from './view7.jsx';
export function view8(scope) {
  return (
    <AdminShell
      session={scope.session}
      title={'Maktablar va platforma nazorati'}
      subtitle={
        scope.stats?.updatedAt ? `Yangilangan vaqt: ${formatDateTime(scope.stats.updatedAt)}` : undefined
      }
      actions={
        <ActionButton
          loadingLabel={'Yuklanmoqda...'}
          type={'button'}
          onClick={() => scope.loadData()}
          className={
            'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }
        >
          {<RefreshCw className={'h-3.5 w-3.5'} />}
          {<span>{'Yangilash'}</span>}
        </ActionButton>
      }
    >
      {view7(scope)}
      {
        <ConfirmDialog
          open={Boolean(scope.statusTarget)}
          onClose={() => scope.setStatusTarget(null)}
          onConfirm={scope.handleToggleSchoolStatus}
          title={
            scope.statusTarget?.next === 'blocked' ? 'Maktab bloklansinmi?' : 'Maktab faollashtirilsinmi?'
          }
          message={
            scope.statusTarget?.next === 'blocked'
              ? "Maktab admini kirishi yopiladi. Ma'lumotlar o'chirilmaydi."
              : "Maktab admini qayta kirishi mumkin bo'ladi."
          }
          confirmLabel={scope.statusTarget?.next === 'blocked' ? 'Bloklash' : 'Faollashtirish'}
          danger={scope.statusTarget?.next === 'blocked'}
        />
      }
    </AdminShell>
  );
}
