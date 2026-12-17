import { useDashboardTheme } from './dashboardTheme';

/** Fondo oscuro detrás del menú lateral cuando se abre como cajón (celular y tablet). */
export const SidebarBackdrop = () => {
  const { sidebarOpen, setSidebarOpen } = useDashboardTheme();
  if (!sidebarOpen) return null;
  return <div className="fixed inset-0 z-99 bg-night/50 backdrop-blur-xs xl:hidden" aria-hidden="true" onClick={() => setSidebarOpen(false)} />;
};
