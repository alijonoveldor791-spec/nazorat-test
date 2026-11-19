// React ichki o'tishlarida sahifa sarlavhasi va hash manziliga o'tishni saqlaydi.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const TITLES = {
  '/eski-testlar': 'Ochiq testlar - Nazorat',
  '/': 'Nazorat - Bilimingizni ishonch bilan sinang - Nazorat',
  '/natija': 'Test natijasi - Nazorat',
  '/teacher': "O'qituvchi kabinetiga kirish - Nazorat",
  '/test-kirish': 'Testga kirish - Nazorat',
  '/test': 'Testni yechish - Nazorat',
  '/bosh-admin': 'Maktablar va nazorat - Nazorat',
  '/bosh-admin/umumiy-bank': 'Umumiy test banki - Nazorat',
  '/oqituvchi': 'Boshqaruv paneli - Nazorat',
  '/oqituvchi/kirish': "O'qituvchi kabinetiga kirish - Nazorat",
  '/oqituvchi/natijalar': 'Natijalar - Nazorat',
  '/oqituvchi/savollar-bazasi': 'Savollar bazasi - Nazorat',
  '/oqituvchi/sinflar': 'Sinflar va guruhlar - Nazorat',
  '/oqituvchi/sozlamalar': 'Sozlamalar - Nazorat',
  '/oqituvchi/test-tahrir': 'Testni tahrirlash - Nazorat',
  '/oqituvchi/testlar': 'Testlar - Nazorat',
};
export function useRouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const canonical = pathname.replace(/\/index\.html$|\.html$|\/$/g, '') || '/';
    document.title = TITLES[canonical] || 'Nazorat';
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const scroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        return true;
      }
      return false;
    };
    if (scroll()) return;
    const observer = new MutationObserver(() => {
      if (scroll()) observer.disconnect();
    });
    observer.observe(document.getElementById('app'), { childList: true, subtree: true });
    const timeout = setTimeout(() => observer.disconnect(), 5000);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [pathname, hash]);
}
