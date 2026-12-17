import { useState } from 'react';
import { cn } from '@/utils/cn';
import type { TGoogleResponse } from '@/types/analytics';
import { calculateChange, formatDecimal, formatInteger, formatRateDecimal, positionChange, type TChange } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { IconClick, IconEye, IconPercent, IconPosition, type TIcon } from '@/components/dashboard/icons/icons';
import { TimeChart } from '@/components/dashboard/charts/TimeChart';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';

type TKey = 'impressions' | 'clicks' | 'ctr' | 'position';

type TStatDefinition = {
  key: TKey;
  label: string;
  Icon: TIcon;
  meaning: string;
  format: (n: number) => string;
  change: (t: TGoogleResponse['totals']) => TChange | null;
};

const STATS: TStatDefinition[] = [
  { key: 'impressions', label: 'Impresiones', Icon: IconEye, meaning: MEANING.impressions, format: formatInteger, change: (t) => calculateChange(t.impressions.value, t.impressions.previous) },
  { key: 'clicks', label: 'Clics desde Google', Icon: IconClick, meaning: MEANING.clicks, format: formatInteger, change: (t) => calculateChange(t.clicks.value, t.clicks.previous) },
  { key: 'ctr', label: 'De cada 100 que te vieron, entraron', Icon: IconPercent, meaning: MEANING.ctr, format: formatRateDecimal, change: (t) => calculateChange(t.ctr.value, t.ctr.previous) },
  { key: 'position', label: 'Posición media', Icon: IconPosition, meaning: MEANING.position, format: formatDecimal, change: (t) => positionChange(t.position.value, t.position.previous) },
];

/** Las cuatro cifras de Google; la elegida se ve en la gráfica de abajo. */
export const GoogleStats = ({ data, against }: { data: TGoogleResponse; against: string | null }) => {
  const [selected, setSelected] = useState<TKey>('clicks');
  const stat = STATS.find((s) => s.key === selected)!;
  const noActivity = data.totals.impressions.value === 0;

  return (
    <>
      <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4" role="group" aria-label="Elige qué cifra ver en la gráfica">
        {STATS.map((s) => {
          const active = s.key === selected;
          const { Icon } = s;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(s.key)}
              className={cn(
                'flex flex-col rounded-2xl border bg-surface p-5 text-left transition-colors md:p-6 dark:bg-surface/3',
                active ? 'border-brand-primary ring-1 ring-brand-primary dark:border-surface/50 dark:ring-surface/50' : 'border-line hover:border-line-strong dark:border-ink dark:hover:border-charcoal',
              )}
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand-accent/12 text-brand-primary dark:bg-ink dark:text-surface/90">
                <Icon className="size-6 lg:size-6" />
              </span>
              <span className="mt-5 text-sm text-steel dark:text-haze lg:text-sm">{s.label}</span>
              <span className="mt-2 text-title-sm font-bold text-ink dark:text-surface/90 lg:text-title-sm">{noActivity ? '—' : s.format(data.totals[s.key].value)}</span>
              {!noActivity && <Comparison change={s.change(data.totals)} against={against} className="mt-3" />}
              <span className="mt-3 text-sm text-steel-dark dark:text-haze lg:text-sm">{s.meaning}</span>
            </button>
          );
        })}
      </div>

      <Card title={`${stat.label}, en el tiempo`} meaning={stat.meaning}>
        {noActivity ? (
          <EmptyState>No hubo actividad en este periodo.</EmptyState>
        ) : (
          <TimeChart
            labels={data.series.map((p) => p.label)}
            series={[{ name: stat.label, values: data.series.map((p) => (stat.key === 'ctr' ? Math.round(p.ctr * 1000) / 10 : p[stat.key])) }]}
            format={stat.key === 'ctr' ? 'percent' : stat.key === 'position' ? 'decimal' : 'integer'}
            reversed={stat.key === 'position'}
          />
        )}
      </Card>
    </>
  );
};
