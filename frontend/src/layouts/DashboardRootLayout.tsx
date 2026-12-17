import { Outlet } from 'react-router';
import { DashboardThemeProvider } from '@/components/dashboard/layout/DashboardThemeProvider';

/** Raíz de todo el dashboard (paneles, acceso, admin y 404): fuente Outfit, fondo y modo oscuro. */
export const DashboardRootLayout = () => (
  <DashboardThemeProvider>
    <Outlet />
  </DashboardThemeProvider>
);
