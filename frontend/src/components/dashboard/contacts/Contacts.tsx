import type { TContactsResponse } from '@/types/analytics';
import { CHANNEL_NAME } from '@/utils/channels';
import { MEANING } from '@/utils/meanings';
import { PERIOD_COMPARISON, PERIOD_PHRASE } from '@/utils/period';
import { BarChart } from '@/components/dashboard/charts/BarChart';
import { Screen } from '@/components/dashboard/layout/Screen';
import { SourceNoticeCard } from '@/components/dashboard/notices/SourceNoticeCard';
import { BarList } from '@/components/dashboard/ui/BarList';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { ChannelLegend } from './ChannelLegend';
import { ContactsHeader } from './ContactsHeader';
import { Funnel } from './Funnel';

const NO_ACTIVITY = 'No hubo actividad en este periodo.';

/** Contactos: ¿te contactan? */
export const Contacts = ({ data }: { data: TContactsResponse }) => {
  const { period } = data;
  const status = data.sources.ga4;
  const against = PERIOD_COMPARISON[period];
  const noActivity = data.totals.contacts.value === 0;

  return (
    <Screen title="Contactos" subtitle={`¿Te contactan? Esto pasó ${PERIOD_PHRASE[period]}.`}>
      {status !== 'ok' ? (
        <SourceNoticeCard source="ga4" status={status} />
      ) : (
        <>
          <ContactsHeader data={data} against={against} />

          <Card title="Contactos en el tiempo, por canal" meaning="Por dónde te escribieron o te llamaron." actions={<ChannelLegend channels={data.channels} />}>
            {noActivity ? (
              <EmptyState>{NO_ACTIVITY}</EmptyState>
            ) : (
              <BarChart labels={data.series.map((p) => p.label)} series={data.channels.map((c, i) => ({ name: c.label, values: data.series.map((p) => p.counts[i]) }))} />
            )}
          </Card>

          <Card title="Embudo" meaning={MEANING.funnel} className="xl:col-span-7">
            {data.funnel.visits === 0 ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <Funnel funnel={data.funnel} />}
          </Card>

          <Card title="De dónde llegaron los que te contactaron" meaning="El camino que usaron para llegar a tu sitio antes de escribirte o llamarte." className="xl:col-span-5">
            {noActivity ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <BarList total={data.totals.contacts.value} rows={data.origins.map((o) => ({ label: CHANNEL_NAME[o.channel], value: o.contacts }))} />}
          </Card>
        </>
      )}
    </Screen>
  );
};
