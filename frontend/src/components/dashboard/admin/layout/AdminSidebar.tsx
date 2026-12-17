import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { cn } from '@/utils/cn';
import lockupDark from '@/assets/media/brand/menda-lockup-oscuro.png';
import markDark from '@/assets/media/brand/menda-marca-oscuro.svg';
import { SectionLabel } from '@/components/dashboard/ui/SectionLabel';
import { useDashboardTheme } from '@/components/dashboard/layout/dashboardTheme';
import { isActive } from '@/components/dashboard/layout/nav';
import { ADMIN_NAV } from './adminNav';

/** Menú lateral del admin, siempre con los colores de Menda. En pantallas chicas es un cajón. */
export const AdminSidebar = () => {
  const { sidebarOpen: open, setSidebarOpen } = useDashboardTheme();
  const { pathname } = useLocation();
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (window.innerWidth < 1280 && asideRef.current && !asideRef.current.contains(e.target as Node)) setSidebarOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, setSidebarOpen]);

  return (
    <aside
      ref={asideRef}
      className={cn(
        'sidebar sidebar-marca fixed top-0 left-0 z-9999 flex h-screen w-72.5 flex-col border-r border-transparent bg-brand-primary px-5 transition-all duration-300 xl:static xl:translate-x-0 dark:border-ink dark:bg-shade',
        open ? 'translate-x-0 xl:w-22.5' : '-translate-x-full',
      )}
      aria-label="Menú del admin"
    >
      <div className={cn('flex items-center gap-2 pt-5 pb-8', open && 'xl:justify-center')}>
        <Link to="/admin/empresas" className="min-w-0" aria-label="Admin de Menda: empresas">
          <span className={cn('flex items-center gap-3', open && 'xl:hidden')}>
            {/* En la barra (Tinta) va siempre el logo para fondo oscuro. */}
            <img src={lockupDark} alt="Menda Studio" width={616} height={160} className="h-9 w-auto" />
            <span className="rounded-md bg-brand-primary-contrast/10 px-2 py-0.5 text-xs font-medium text-brand-primary-contrast/80 dark:bg-surface/5 dark:text-line-strong lg:text-xs">Admin</span>
          </span>
          <img className={cn('size-8', open ? 'hidden xl:block' : 'hidden')} src={markDark} alt="" />
        </Link>
      </div>
      <nav aria-label="Pantallas del admin" className="no-scrollbar flex-1 overflow-y-auto">
        <h3 className="mb-4">
          <SectionLabel variant="onBrand" className={cn('block', open && 'xl:hidden')}>
            Menú
          </SectionLabel>
        </h3>
        <ul className="mb-6 flex flex-col gap-1">
          {ADMIN_NAV.map(({ href, label, Icon }) => {
            const active = isActive(href, pathname);
            return (
              <li key={href}>
                <Link
                  to={href}
                  onClick={() => window.innerWidth < 1280 && setSidebarOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn('group menu-item', active ? 'menu-item-active' : 'menu-item-inactive')}
                >
                  <Icon className={active ? 'menu-item-icon-active' : 'menu-item-icon-inactive'} />
                  <span className={cn('menu-item-text', open && 'xl:hidden')}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
