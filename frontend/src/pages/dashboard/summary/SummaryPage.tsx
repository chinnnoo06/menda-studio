import { getRealtime, getSummary } from '@/utils/data/panel/summary';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Summary } from '@/components/dashboard/summary/Summary';
import { SummarySkeleton } from '@/components/dashboard/summary/SummarySkeleton';

export const SummaryPage = () => {
  const { period, example, loading } = usePanelExample();
  return (
    <>
      <title>Resumen | Menda Panel</title>
      {loading ? <SummarySkeleton /> : <Summary summary={getSummary(period, example)} realtime={getRealtime(example)} />}
    </>
  );
};
