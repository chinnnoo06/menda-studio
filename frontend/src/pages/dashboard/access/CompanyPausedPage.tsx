import { brandVariables } from '@/utils/brand';
import { COMPANY } from '@/utils/data/panel/company';
import { MENDA_WHATSAPP } from '@/utils/data/panel/connections';
import { AccessFrame } from '@/components/dashboard/access/AccessFrame';
import { CompanyPaused } from '@/components/dashboard/access/CompanyPaused';
import { CompanyBrand } from '@/components/dashboard/layout/CompanyBrand';

/**
 * A dónde manda el panel cuando la API responde 403 COMPANY_SUSPENDED. La marca sale de
 * GET /auth/owner/me, que no pasa por companyApproved y sigue respondiendo.
 */
export const CompanyPausedPage = () => {
  const brand = COMPANY.branding;
  return (
    <AccessFrame style={brandVariables(brand)} logo={<CompanyBrand brand={brand} />}>
      <title>Panel en pausa | Menda Panel</title>
      <CompanyPaused company={brand.name} whatsapp={MENDA_WHATSAPP} />
    </AccessFrame>
  );
};
