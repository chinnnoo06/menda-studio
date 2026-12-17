import { createContext, useContext } from 'react';

// Estado visual del dashboard: menú lateral abierto o cerrado y modo oscuro.
// No son datos de la app: solo cómo se ve. Lo da DashboardThemeProvider.

export type TDashboardTheme = {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export const DashboardThemeContext = createContext<TDashboardTheme | null>(null);

export const useDashboardTheme = () => {
  const value = useContext(DashboardThemeContext);
  if (!value) throw new Error('useDashboardTheme fuera de DashboardThemeProvider');
  return value;
};
