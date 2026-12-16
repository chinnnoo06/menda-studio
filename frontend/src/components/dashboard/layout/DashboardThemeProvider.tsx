import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DashboardThemeContext } from './dashboardTheme';

// Fuente, fondo y modo oscuro de todo el dashboard (paneles, acceso y admin). La landing no lo usa.
const BODY_CLASSES = ['relative', 'z-1', 'bg-mist', 'font-outfit', 'font-normal'];
const DARK_BODY_CLASS = 'bg-night';

const readDarkMode = () => {
  try {
    return JSON.parse(localStorage.getItem('darkMode') ?? 'false') === true;
  } catch {
    return false;
  }
};

export const DashboardThemeProvider = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(readDarkMode);

  useEffect(() => {
    document.body.classList.add(...BODY_CLASSES);
    return () => document.body.classList.remove(...BODY_CLASSES, DARK_BODY_CLASS, 'dark');
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    document.body.classList.toggle(DARK_BODY_CLASS, darkMode);
    document.documentElement.classList.toggle('dark', darkMode);
    return () => document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((d) => {
      localStorage.setItem('darkMode', JSON.stringify(!d));
      return !d;
    });
  }, []);

  const value = useMemo(() => ({ sidebarOpen, setSidebarOpen, darkMode, toggleDarkMode }), [sidebarOpen, darkMode, toggleDarkMode]);
  return <DashboardThemeContext.Provider value={value}>{children}</DashboardThemeContext.Provider>;
};
