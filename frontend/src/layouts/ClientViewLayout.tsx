import { Outlet, useParams } from 'react-router';
import type { TOwner } from '@/types/owner';
import { brandVariables } from '@/utils/brand';
import { companyFromParam } from '@/utils/data/admin/company';
import { readClientViewScreen } from '@/utils/data/admin/clientView';
import { ClientViewStrip } from '@/components/dashboard/admin/layout/ClientViewStrip';
import { PanelShell } from '@/components/dashboard/layout/PanelShell';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';

/**
 * "Ver como cliente": el mismo marco del panel, con la marca de la empresa y la franja de aviso.
 * Una empresa o una pantalla que no existe da la página 404 completa.
 */
export const ClientViewLayout = () => {
  const { companyId, screen } = useParams();
  const company = companyFromParam(companyId);
  if (!company || (screen !== undefined && !readClientViewScreen(screen, company.hasBlog))) return <NotFoundPage />;
  const brand = { name: company.name, domain: company.domain, ...company.branding };
  // Sin cliente todavía, el menú de la cuenta dice de quién sería.
  const owner: TOwner = company.owner
    ? { fullName: company.owner.fullName, email: company.owner.email, pendingEmail: null, avatar: null, isVerified: true }
    : { fullName: 'Sin cliente', email: 'Todavía nadie tiene cuenta', pendingEmail: null, avatar: null, isVerified: true };
  return (
    <div style={brandVariables(brand)}>
      <PanelShell
        base={`/admin/empresas/${company.id}/panel`}
        brand={brand}
        owner={owner}
        hasBlog={company.hasBlog}
        hidden={['/panel/perfil', '/panel/conexiones']}
        strip={<ClientViewStrip company={company} />}
        account={{ logoutHref: `/admin/empresas/${company.id}`, logoutText: 'Volver al admin' }}
      >
        <Outlet context={company} />
      </PanelShell>
    </div>
  );
};
