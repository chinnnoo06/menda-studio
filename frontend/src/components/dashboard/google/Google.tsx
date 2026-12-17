import type { TGoogleResponse } from '@/types/analytics';
import { PERIOD_COMPARISON, PERIOD_PHRASE, PERIODS_WITH_GSC_DELAY } from '@/utils/period';
import { Screen } from '@/components/dashboard/layout/Screen';
import { GoogleDelayNotice } from '@/components/dashboard/notices/GoogleDelayNotice';
import { SourceNoticeCard } from '@/components/dashboard/notices/SourceNoticeCard';
import { GooglePagesTable } from './GooglePagesTable';
import { GoogleStats } from './GoogleStats';
import { SearchesTable } from './SearchesTable';

/** En Google: ¿te encuentran en Google? */
export const Google = ({ data }: { data: TGoogleResponse }) => {
  const { period } = data;
  const status = data.sources.gsc;
  const against = PERIOD_COMPARISON[period];

  return (
    <Screen title="En Google" subtitle={`¿Te encuentran en Google? Esto pasó ${PERIOD_PHRASE[period]}.`}>
      {status !== 'ok' ? (
        <SourceNoticeCard source="gsc" status={status} />
      ) : (
        <>
          {PERIODS_WITH_GSC_DELAY.includes(period) && <GoogleDelayNotice className="col-span-12" />}
          <GoogleStats data={data} against={against} />
          <SearchesTable queries={data.queries} hasComparison={against !== null} />
          <GooglePagesTable pages={data.pages} />
        </>
      )}
    </Screen>
  );
};
