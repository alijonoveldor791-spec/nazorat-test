// Sahifaning holati, hodisalari yoki natijaviy ko'rinishini tayyorlaydi.

import { useSidebar } from '../../../hooks/use-sidebar.js';
import { useNavigate } from '../../../lib/navigation.js';
import { logoutSession } from '../../../lib/api.js';
import { copyToClipboard } from '../../../lib/format.js';
import { useTheme } from '../../theme-context.jsx';
import { useToast } from '../../toast-context.jsx';
import { TEACHER_NAV, SUPER_NAV } from './shared.js';
import { view0 } from './view0.jsx';
import { view2 } from './view2.jsx';
import { view4 } from './view4.jsx';
export function usePart0(scope) {
  ({ theme: scope.theme, toggleTheme: scope.toggleTheme } = useTheme());
  ({ toast: scope.toast } = useToast());
  scope.navigate = useNavigate();
  Object.assign(scope, useSidebar());
  scope.isSuper = scope.session?.role === 'super_admin';
  scope.navItems = scope.isSuper ? SUPER_NAV : TEACHER_NAV;
  scope.handleLogout = async () => {
    try {
      await logoutSession();
      scope.navigate('/oqituvchi/kirish', {
        replace: true,
      });
    } catch {
      scope.toast("Serverdan chiqish tasdiqlanmadi. Qayta urinib ko'ring.", true);
    }
  };
  scope.handleCopySchoolId = async () => {
    if (!scope.session?.public_school_id) return;
    const ok = await copyToClipboard(scope.session.public_school_id);
    scope.toast(
      ok
        ? `Maktab IDsi nusxalandi: ${scope.session.public_school_id}`
        : `Nusxalanmadi: ${scope.session.public_school_id}`,
      !ok
    );
  };
  scope.sidebarContent = (
    <div className={'flex h-full flex-col justify-between bg-white px-4 py-5 dark:bg-slate-900'}>
      {view0(scope)}
      {view2(scope)}
    </div>
  );
  return {
    done: true,
    value: view4(scope),
  };
}
