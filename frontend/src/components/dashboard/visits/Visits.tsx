import type { TVisitsResponse } from '@/types/analytics';
import { CHANNEL_DETAIL, CHANNEL_NAME } from '@/utils/channels';
import { calculateChange, formatDuration, formatInteger, formatRate } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { PERIOD_COMPARISON, PERIOD_PHRASE } from '@/utils/period';
import { IconClock, IconEye, IconProfile, IconVisits } from '@/components/dashboard/icons/icons';
import { ChartLegend } from '@/components/dashboard/charts/ChartLegend';
import { TimeChart } from '@/components/dashboard/charts/TimeChart';
import { Screen } from '@/components/dashboard/layout/Screen';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { StatCard } from '@/components/dashboard/metrics/StatCard';
import { SourceNoticeCard } from '@/components/dashboard/notices/SourceNoticeCard';
import { BarList } from '@/components/dashboard/ui/BarList';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL_END, CELL_MAIN } from '@/components/dashboard/ui/table/styles';
import { DevicesCard } from './DevicesCard';

const NO_ACTIVITY = 'No hubo actividad en este periodo.';

/** Visitas: ¿quién llega y le interesa? */
export const Visits = ({ data }: { data: TVisitsResponse }) => {
  const { period } = data;
  const status = data.sources.ga4;
  const against = PERIOD_COMPARISON[period];
  const t = data.totals;
  const noActivity = t.sessions.value === 0;
  const total = t.sessions.value;

  return (
    <Screen title="Visitas" subtitle={`¿Quién llega y le interesa? Esto pasó ${PERIOD_PHRASE[period]}.`}>
      {status !== 'ok' ? (
        <SourceNoticeCard source="ga4" status={status} />
      ) : (
        <>
          <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
            <StatCard Icon={IconVisits} label="Visitas" value={formatInteger(t.sessions.value)} meaning={MEANING.visits} comparison={!noActivity && <Comparison change={calculateChange(t.sessions.value, t.sessions.previous)} against={against} className="mt-3" />} />
            <StatCard Icon={IconProfile} label="Personas" value={formatInteger(t.users.value)} meaning={MEANING.people} comparison={!noActivity && <Comparison change={calculateChange(t.users.value, t.users.previous)} against={against} className="mt-3" />} />
            <StatCard
              Icon={IconEye}
              label="Tasa de interacción"
              value={noActivity ? '—' : formatRate(t.engagementRate.value)}
              meaning={MEANING.engagement}
              comparison={!noActivity && <Comparison change={calculateChange(t.engagementRate.value, t.engagementRate.previous, 'rate')} against={against} className="mt-3" />}
            />
            <StatCard
              Icon={IconClock}
              label="Tiempo de interacción"
              value={noActivity ? '—' : formatDuration(t.engagementTime.value)}
              meaning={MEANING.time}
              comparison={!noActivity && <Comparison change={calculateChange(t.engagementTime.value, t.engagementTime.previous)} against={against} className="mt-3" />}
            />
          </div>

          <Card title="Visitas y personas, en el tiempo" meaning="Una persona puede entrar varias veces: por eso hay más visitas que personas." actions={!noActivity && <ChartLegend items={[{ label: 'Visitas' }, { label: 'Personas', soft: true }]} />}>
            {noActivity ? (
              <EmptyState>{NO_ACTIVITY}</EmptyState>
            ) : (
              <TimeChart
                labels={data.series.map((p) => p.label)}
                series={[
                  { name: 'Visitas', values: data.series.map((p) => p.sessions) },
                  { name: 'Personas', values: data.series.map((p) => p.users), soft: true },
                ]}
              />
            )}
          </Card>

          <Card title="De dónde llegan" meaning={MEANING.origin} className="xl:col-span-7">
            {noActivity ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <BarList total={total} rows={data.channels.map((c) => ({ label: CHANNEL_NAME[c.channel], detail: CHANNEL_DETAIL[c.channel], value: c.sessions }))} />}
          </Card>

          <DevicesCard devices={data.devices} total={total} />

          <Card title="Ciudad" meaning="Las 10 ciudades desde donde más te visitan." className="xl:col-span-5">
            {noActivity ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <BarList total={total} rows={data.cities.map((c) => ({ label: c.city, value: c.sessions }))} />}
          </Card>

          <Card title="Páginas más vistas" meaning="Las páginas de tu sitio que más abrieron. Una visita puede ver varias." className="xl:col-span-7">
            {noActivity ? (
              <EmptyState>{NO_ACTIVITY}</EmptyState>
            ) : (
              <Table minWidth="min-w-0" columns={[{ title: 'Página' }, { title: 'Veces que la vieron', align: 'end' }]}>
                {data.pages.map((p) => (
                  <tr key={p.path}>
                    <td className={CELL_MAIN}>
                      {p.title}
                      <span className="block text-xs font-normal text-steel dark:text-haze lg:text-xs">{p.path}</span>
                    </td>
                    <td className={CELL_END}>{formatInteger(p.views)}</td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
        </>
      )}
    </Screen>
  );
};
