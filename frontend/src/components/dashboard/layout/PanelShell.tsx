import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import type { TBrandingResponse } from '@/types/analytics';
import type { TOwner } from '@/types/owner';
import { BottomNav } from './BottomNav';
import { isActive, USES_PERIOD } from './nav';
import { PanelBaseContext, usePanelRoute } from './panelRoute';
import { PanelHeader, type TPanelAccount } from './PanelHeader';
import { PanelSidebar } from './PanelSidebar';
import { SidebarBackdrop } from './SidebarBackdrop';

type TPanelFrameProps = {
  brand: TBrandingResponse;
  owner: TOwner;
  hasBlog: boolean;
  /** Franja arriba de todo ("Estás viendo el panel de DILAE como admin"). */
  strip?: ReactNode;
  /** Aviso discreto bajo el header, solo del cliente (por ejemplo, correo sin confirmar). */
  notice?: ReactNode;
  /** Pantallas que no aplican (en "Ver como cliente"). */
  hidden?: string[];
  account?: TPanelAccount;
  children: ReactNode;
};

const PanelFrame = ({ brand, owner, hasBlog, strip, notice, hidden, account, children }: TPanelFrameProps) => {
  const pathname = usePanelRoute().relative(useLocation().pathname);
  const withPeriod = [...USES_PERIOD].some((h) => isActive(h, pathname));
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <a href="#contenido" className="sr-only focus:not-sr-only">
        Ir al contenido
      </a>
      {strip}
      <div className="flex min-h-0 flex-1">
        <SidebarBackdrop />
        <PanelSidebar brand={brand} hasBlog={hasBlog} hidden={hidden} />
        <div className="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
          <PanelHeader brand={brand} owner={owner} withPeriod={withPeriod} account={account} hidden={hidden} />
          {notice}
          <main id="contenido" className="flex-1">
            {children}
          </main>
        </div>
      </div>
      <BottomNav hasBlog={hasBlog} hidden={hidden} />
    </div>
  );
};

type TPanelShellProps = TPanelFrameProps & {
  /** Dónde vive el panel: /panel para el cliente; /admin/empresas/:companyId/panel en "Ver como cliente". */
  base?: string;
};

/** Marco del panel del cliente: menú lateral, header, aviso y navegación inferior en celular. */
export const PanelShell = ({ base = '/panel', ...props }: TPanelShellProps) => (
  <PanelBaseContext.Provider value={base}>
    <PanelFrame {...props} />
  </PanelBaseContext.Provider>
);
