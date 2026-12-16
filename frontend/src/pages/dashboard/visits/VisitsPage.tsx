import { getVisits } from '@/utils/data/panel/visits';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Visits } from '@/components/dashboard/visits/Visits';
import { VisitsSkeleton } from '@/components/dashboard/visits/VisitsSkeleton';

export const VisitsPage = () => {
  const { period, example, loading } = usePanelExample();
  return (
    <>
      <title>Visitas | Menda Panel</title>
      {loading ? <VisitsSkeleton /> : <Visits data={getVisits(period, example)} />}
    </>
  );
};
