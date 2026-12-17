import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TAdminMe } from '@/types/admin';
import { IconProfile } from '@/components/dashboard/icons/icons';
import { MendaLogo } from '@/components/dashboard/access/MendaLogo';
import { AccountMenu } from '@/components/dashboard/layout/AccountMenu';
import { DarkModeButton } from '@/components/dashboard/layout/DarkModeButton';
import { useDashboardTheme } from '@/components/dashboard/layout/dashboardTheme';
import { HEADER_BUTTON } from '@/components/dashboard/layout/styles';

/** Header del admin: menú, logo de Menda (en pantallas chicas), modo oscuro y cuenta. */
export const AdminHeader = ({ admin }: { admin: TAdminMe }) => {
  const { sidebarOpen, setSidebarOpen } = useDashboardTheme();
  return (
    <header className="sticky top-0 z-50 w-full shrink-0 border-b border-line bg-surface dark:border-ink dark:bg-night">
      <div className="flex items-center justify-between gap-3 px-3 py-3 md:px-6 xl:py-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen((o) => !o);
            }}
            aria-label={sidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
            className={cn(HEADER_BUTTON, 'size-10 text-steel lg:size-11')}
          >
            <svg className="size-auto! rtl:-scale-x-100" width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M1.333 1h13.334M1.333 11h13.334M1.333 6H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <Link to="/admin/empresas" className="min-w-0 xl:hidden" aria-label="Admin de Menda">
            <MendaLogo className="h-8" />
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2 2xsm:gap-3">
          <DarkModeButton />
          <AccountMenu name={admin.name} email={admin.email} links={[{ href: '/admin/mi-cuenta', label: 'Mi cuenta', Icon: IconProfile }]} logoutHref="/admin/iniciar-sesion" />
        </div>
      </div>
    </header>
  );
};
