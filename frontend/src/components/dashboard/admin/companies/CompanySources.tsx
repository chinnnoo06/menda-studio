import { cn } from '@/utils/cn';
import type { TSourceStatus } from '@/types/analytics';
import type { TCompanyListItem, TSourceType } from '@/types/admin';
import { IconAlert } from '@/components/dashboard/icons/icons';

/** En la fase 1 solo se usan Google Analytics y Search Console. */
const SOURCES: { type: TSourceType; label: string }[] = [
  { type: 'ga4', label: 'Analytics' },
  { type: 'gsc', label: 'Search Console' },
];

const DOT: Record<TSourceStatus, { className: string; text: string }> = {
  ok: { className: 'bg-success-500', text: 'conectada' },
  error: { className: 'bg-danger-500', text: 'con error' },
  off: { className: 'bg-line-strong dark:bg-steel-dark', text: 'sin conectar' },
};

/** Estado de cada fuente de una empresa, con un punto de color. */
export const CompanySources = ({ company: c }: { company: TCompanyListItem }) => (
  <ul className="flex flex-col gap-1">
    {SOURCES.map((s) => {
      const status = c.dataSources.find((d) => d.type === s.type)?.status ?? 'off';
      return (
        <li key={s.type} className="flex items-center gap-2 text-sm whitespace-nowrap text-charcoal dark:text-line-strong lg:text-sm">
          <span className={cn('size-2 shrink-0 rounded-full', DOT[status].className)} aria-hidden="true" />
          {s.label}
          <span className="sr-only">: {DOT[status].text}</span>
          {status === 'error' && <IconAlert className="size-4 text-steel dark:text-haze" />}
        </li>
      );
    })}
  </ul>
);
