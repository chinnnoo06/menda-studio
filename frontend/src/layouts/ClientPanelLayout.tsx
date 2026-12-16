import { Outlet } from 'react-router';
import { brandVariables } from '@/utils/brand';
import { COMPANY, OWNER } from '@/utils/data/panel/company';
import { PanelShell } from '@/components/dashboard/layout/PanelShell';
import { UnconfirmedEmailBanner } from '@/components/dashboard/layout/UnconfirmedEmailBanner';

/** Panel del cliente (/panel): con los colores de su empresa. */
export const ClientPanelLayout = () => (
  <div style={brandVariables(COMPANY.branding)}>
    <PanelShell brand={COMPANY.branding} owner={OWNER} hasBlog={COMPANY.hasBlog} notice={<UnconfirmedEmailBanner email={OWNER.email} verified={OWNER.isVerified} />}>
      <Outlet />
    </PanelShell>
  </div>
);
