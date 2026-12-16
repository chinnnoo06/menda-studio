import type { TBlogResponse } from '@/types/analytics';
import { CHANNEL_NAME } from '@/utils/channels';
import { calculateChange, formatInteger } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { PERIOD_COMPARISON, PERIOD_PHRASE } from '@/utils/period';
import { IconBlog, IconProfile } from '@/components/dashboard/icons/icons';
import { TimeChart } from '@/components/dashboard/charts/TimeChart';
import { Screen } from '@/components/dashboard/layout/Screen';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { StatCard } from '@/components/dashboard/metrics/StatCard';
import { SourceNoticeCard } from '@/components/dashboard/notices/SourceNoticeCard';
import { BarList } from '@/components/dashboard/ui/BarList';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL, CELL_MAIN } from '@/components/dashboard/ui/table/styles';

const NO_ACTIVITY = 'No hubo actividad en este periodo.';

/** Blog: solo si la empresa tiene blog. */
export const Blog = ({ data }: { data: TBlogResponse }) => {
  const { period } = data;
  const status = data.sources.ga4;
  const against = PERIOD_COMPARISON[period];
  const t = data.totals;
  const noActivity = t.views.value === 0;

  return (
    <Screen title="Blog" subtitle={`¿Leen tu blog? Esto pasó ${PERIOD_PHRASE[period]}.`}>
      {status !== 'ok' ? (
        <SourceNoticeCard source="ga4" status={status} />
      ) : (
        <>
          <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:col-span-4 xl:grid-cols-1">
            <StatCard Icon={IconBlog} label="Vistas del blog" value={formatInteger(t.views.value)} meaning={MEANING.blogViews} comparison={!noActivity && <Comparison change={calculateChange(t.views.value, t.views.previous)} against={against} className="mt-3" />} />
            <StatCard Icon={IconProfile} label="Personas que leyeron" value={formatInteger(t.readers.value)} meaning={MEANING.readers} comparison={!noActivity && <Comparison change={calculateChange(t.readers.value, t.readers.previous)} against={against} className="mt-3" />} />
          </div>

          <Card title="Vistas del blog, en el tiempo" meaning={MEANING.blogViews} className="xl:col-span-8">
            {noActivity ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <TimeChart labels={data.series.map((p) => p.label)} series={[{ name: 'Vistas', values: data.series.map((p) => p.views) }]} height={330} />}
          </Card>

          <Card title="Artículos más leídos" meaning="Los artículos que más abrieron en este periodo." className="xl:col-span-7">
            {noActivity ? (
              <EmptyState>{NO_ACTIVITY}</EmptyState>
            ) : (
              <Table minWidth="min-w-0" columns={[{ title: 'Artículo' }, { title: 'Vistas', align: 'end' }]}>
                {data.articles.map((a) => (
                  <tr key={a.path}>
                    <td className={CELL_MAIN}>
                      {a.title}
                      <span className="block text-xs font-normal text-steel dark:text-haze lg:text-xs">{a.path}</span>
                    </td>
                    <td className={CELL}>
                      <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:justify-end sm:gap-2">
                        <span className="font-medium text-ink dark:text-surface/90">{formatInteger(a.views)}</span>
                        <Comparison change={calculateChange(a.views, a.previousViews)} against={against === null ? null : ''} />
                      </div>
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>

          <Card title="De dónde llegan" meaning="Qué camino usaron para llegar a tu blog." className="xl:col-span-5">
            {noActivity ? <EmptyState>{NO_ACTIVITY}</EmptyState> : <BarList total={t.views.value} rows={data.origins.map((o) => ({ label: CHANNEL_NAME[o.channel], value: o.views }))} />}
          </Card>
        </>
      )}
    </Screen>
  );
};
