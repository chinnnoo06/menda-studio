import { useLocation, useSearchParams } from 'react-router';
import { getCompanies, readCompaniesExample, readCompanyFilter } from '@/utils/data/admin/companies';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { CompaniesList } from '@/components/dashboard/admin/companies/CompaniesList';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

export const CompaniesPage = () => {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const filter = readCompanyFilter(params.get('estado'));
  const example = readCompaniesExample(params.get('ejemplo'));
  // Aquí irá GET /admin/companies, con ?isSuspended= cuando el filtro no es "todas".
  return (
    <>
      <title>Empresas | Admin de Menda</title>
      {params.get('ejemplo') === LOADING_EXAMPLE ? (
        <ScreenSkeleton>
          <RowsSkeleton rows={5} />
        </ScreenSkeleton>
      ) : (
        <CompaniesList data={getCompanies(filter, example)} filter={filter} error={example === 'error'} created={example === 'creada' || Boolean((state as { notice?: string } | null)?.notice)} />
      )}
    </>
  );
};
