// Yon menyu holatini saqlaydi va mobil menyuni Escape orqali yopadi.
import { useState, useEffect } from 'react';
export function useSidebar() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('nazorat-sidebar-collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem('nazorat-sidebar-collapsed', String(collapsed));
    } catch {
      /* storage ixtiyoriy */
    }
  }, [collapsed]);
  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [mobileOpen]);
  const toggleSidebar = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) setCollapsed((value) => !value);
    else setMobileOpen((value) => !value);
  };
  return { collapsed, mobileOpen, setMobileOpen, toggleSidebar };
}
