import { useSearchParams } from 'react-router';
import { readNewCompanyExample } from '@/utils/data/admin/newCompany';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { NewCompanyForm } from '@/components/dashboard/admin/companies/NewCompanyForm';
import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { FormSkeleton } from '@/components/dashboard/skeletons/FormSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

export const NewCompanyPage = () => {
  const [params] = useSearchParams();
  return (
    <>
      <title>Agregar empresa | Admin de Menda</title>
      {params.get('ejemplo') === LOADING_EXAMPLE ? (
        <ScreenSkeleton>
          <FormSkeleton className="xl:col-span-7" fields={4} />
          <ChartSkeleton className="xl:col-span-5" />
        </ScreenSkeleton>
      ) : (
        <NewCompanyForm example={readNewCompanyExample(params.get('ejemplo'))} />
      )}
    </>
  );
};
