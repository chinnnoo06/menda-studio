import { useParams, useSearchParams } from 'react-router';
import { companyFromParam, readCompanyExample, readCompanyTab } from '@/utils/data/admin/company';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { CompanySettings } from '@/components/dashboard/admin/company/CompanySettings';
import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { FormSkeleton } from '@/components/dashboard/skeletons/FormSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

export const CompanyDetailPage = () => {
  const { companyId } = useParams();
  const [params] = useSearchParams();
  // Aquí irá GET /admin/companies/:companyId. AdminCompanyLayout ya revisó que exista.
  const company = companyFromParam(companyId);
  if (!company) return null;
  return (
    <>
      <title>{`${company.name} | Admin de Menda`}</title>
      {params.get('ejemplo') === LOADING_EXAMPLE ? (
        <ScreenSkeleton>
          <FormSkeleton className="xl:col-span-7" fields={3} />
          <ChartSkeleton className="xl:col-span-5" />
        </ScreenSkeleton>
      ) : (
        <CompanySettings company={company} tab={readCompanyTab(params.get('pestana'))} example={readCompanyExample(params.get('ejemplo'))} />
      )}
    </>
  );
};
