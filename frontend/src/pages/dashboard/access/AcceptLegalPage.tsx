import { useSearchParams } from 'react-router';
import { brandVariables } from '@/utils/brand';
import { COMPANY } from '@/utils/data/panel/company';
import { NEW_PRIVACY_NOTICE, NEW_TERMS, pendingFromExample, readAcceptExample } from '@/utils/data/access/legal';
import { AcceptLegalForm } from '@/components/dashboard/access/AcceptLegalForm';
import { AccessFrame } from '@/components/dashboard/access/AccessFrame';
import { CompanyBrand } from '@/components/dashboard/layout/CompanyBrand';

/**
 * A dónde manda el panel cuando la API responde 403 LEGAL_ACCEPTANCE_REQUIRED.
 * La marca y `pendingLegal` salen de GET /auth/owner/me; los textos, de GET /legal/terms y GET /legal/privacy-notice.
 */
export const AcceptLegalPage = () => {
  const example = readAcceptExample(useSearchParams()[0].get('ejemplo'));
  const brand = COMPANY.branding;
  return (
    <AccessFrame style={brandVariables(brand)} logo={<CompanyBrand brand={brand} />}>
      <title>Términos nuevos | Menda Panel</title>
      <AcceptLegalForm
        key={example ?? 'normal'}
        pending={pendingFromExample(example)}
        terms={NEW_TERMS.termsOfService}
        privacyNotice={NEW_PRIVACY_NOTICE.privacyNotice}
        fails={example === 'error'}
      />
    </AccessFrame>
  );
};
