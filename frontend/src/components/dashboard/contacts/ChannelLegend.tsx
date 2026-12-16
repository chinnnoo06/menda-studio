import { cn } from '@/utils/cn';
import type { TContactsResponse } from '@/types/analytics';
import { formatInteger } from '@/utils/format';

/** Mismo orden de tonos que la gráfica de barras (useChartColors → scale). */
const CHANNEL_SHADE = ['bg-brand-secondary dark:bg-line', 'bg-steel dark:bg-haze', 'bg-line-strong dark:bg-steel-dark', 'bg-line dark:bg-charcoal'];

/** Leyenda de los canales de contacto con su total. */
export const ChannelLegend = ({ channels }: { channels: TContactsResponse['channels'] }) => (
  <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
    {channels.map((c, i) => (
      <li key={c.channel} className="flex items-center gap-2 text-sm text-charcoal dark:text-line-strong lg:text-sm">
        <span className={cn('size-2.5 rounded-full', CHANNEL_SHADE[i % CHANNEL_SHADE.length])} aria-hidden="true" />
        {c.label}
        <span className="font-medium text-ink dark:text-surface/90">{formatInteger(c.contacts)}</span>
      </li>
    ))}
  </ul>
);
