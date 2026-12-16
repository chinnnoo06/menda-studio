import { getConnections } from '@/utils/data/panel/connections';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Connections } from '@/components/dashboard/connections/Connections';
import { ConnectionsSkeleton } from '@/components/dashboard/connections/ConnectionsSkeleton';

export const ConnectionsPage = () => {
  const { example, loading } = usePanelExample();
  return (
    <>
      <title>Conexiones | Menda Panel</title>
      {loading ? <ConnectionsSkeleton /> : <Connections data={getConnections(example)} />}
    </>
  );
};
