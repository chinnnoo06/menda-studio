import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TBrandingResponse } from '@/types/analytics';
import type { TOwner } from '@/types/owner';
import { IconConnections, IconProfile } from '@/components/dashboard/icons/icons';
import { AccountMenu, type TAccountLink } from './AccountMenu';
import { CompanyBrand } from './CompanyBrand';
import { DarkModeButton } from './DarkModeButton';
import { PeriodSelector } from './PeriodSelector';
import { useDashboardTheme } from './dashboardTheme';
import { usePanelRoute } from './panelRoute';
import { HEADER_BUTTON } from './styles';

/** Lo que cambia del menú de la cuenta en "Ver como cliente". */
export type TPanelAccount = { logoutHref: string; logoutText: string };

type TPanelHeaderProps = {
  brand: TBrandingResponse;
  owner: TOwner;
  withPeriod: boolean;
  account?: TPanelAccount;
  hidden?: string[];
};

const ACCOUNT_LINKS: TAccountLink[] = [
  { href: '/panel/perfil', label: 'Tu perfil', Icon: IconProfile },
  { href: '/panel/conexiones', label: 'Conexiones', Icon: IconConnections },
];

/** Header del panel: menú, empresa (en pantallas chicas), periodo, modo oscuro y cuenta. */
export const PanelHeader = ({ brand, owner, withPeriod, account, hidden }: TPanelHeaderProps) => {
  const { sidebarOpen, setSidebarOpen } = useDashboardTheme();
  const { to } = usePanelRoute();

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
            className={cn(HEADER_BUTTON, 'hidden size-10 text-steel md:inline-flex lg:size-11')}
          >
            <svg className={cn('size-6', sidebarOpen ? 'xl:hidden' : 'hidden')} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
            <svg className={cn('size-auto! rtl:-scale-x-100', sidebarOpen && 'hidden xl:block')} width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.583252 1C0.583252 0.585788 0.919038 0.25 1.33325 0.25H14.6666C15.0808 0.25 15.4166 0.585786 15.4166 1C15.4166 1.41421 15.0808 1.75 14.6666 1.75L1.33325 1.75C0.919038 1.75 0.583252 1.41422 0.583252 1ZM0.583252 11C0.583252 10.5858 0.919038 10.25 1.33325 10.25L14.6666 10.25C15.0808 10.25 15.4166 10.5858 15.4166 11C15.4166 11.4142 15.0808 11.75 14.6666 11.75L1.33325 11.75C0.919038 11.75 0.583252 11.4142 0.583252 11ZM1.33325 5.25C0.919038 5.25 0.583252 5.58579 0.583252 6C0.583252 6.41421 0.919038 6.75 1.33325 6.75L7.99992 6.75C8.41413 6.75 8.74992 6.41421 8.74992 6C8.74992 5.58579 8.41413 5.25 7.99992 5.25L1.33325 5.25Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <Link to={to('/panel/resumen')} className="min-w-0 xl:hidden">
            <CompanyBrand brand={brand} />
          </Link>
          {withPeriod && <PeriodSelector className="hidden xl:block" />}
        </div>

        <div className="flex shrink-0 items-center gap-2 2xsm:gap-3">
          <DarkModeButton />
          <AccountMenu
            name={owner.fullName}
            email={owner.email}
            links={ACCOUNT_LINKS.filter((l) => !hidden?.includes(l.href)).map((l) => ({ ...l, href: to(l.href) }))}
            logoutHref={account?.logoutHref ?? '/iniciar-sesion'}
            logoutText={account?.logoutText}
            photo={owner.avatar}
          />
        </div>
      </div>

      {withPeriod && (
        <div className="border-t border-line px-3 py-3 md:px-6 xl:hidden dark:border-ink">
          <PeriodSelector className="md:w-64" />
        </div>
      )}
    </header>
  );
};
