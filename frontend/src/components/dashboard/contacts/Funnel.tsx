import type { TContactsResponse } from '@/types/analytics';
import { formatInteger, percentage } from '@/utils/format';

/** Embudo: visitaron → vieron productos o servicios → te contactaron. */
export const Funnel = ({ funnel }: { funnel: TContactsResponse['funnel'] }) => {
  const steps = [
    { label: 'Visitaron tu sitio', value: funnel.visits },
    { label: 'Vieron productos o servicios', value: funnel.interested },
    { label: 'Te contactaron', value: funnel.contacts },
  ];
  return (
    <ol className="flex flex-col">
      {steps.map((s, i) => (
        <li key={s.label}>
          {i > 0 && (
            <p className="flex items-center gap-2 py-2.5 ps-4 text-xs text-steel dark:text-haze lg:text-xs">
              <svg className="size-4" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 3v10m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <span className="font-medium text-ink dark:text-surface/90">{percentage(s.value, steps[i - 1].value)}</span> pasa a este paso
              </span>
            </p>
          )}
          <div className="rounded-xl bg-mist p-4 dark:bg-surface/3">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">
                <span className="me-2 text-steel dark:text-haze">{i + 1}.</span>
                {s.label}
              </span>
              <span className="text-base font-semibold text-ink dark:text-surface/90 lg:text-base">{formatInteger(s.value)}</span>
            </div>
            <span className="block h-2 w-full overflow-hidden rounded-sm bg-line dark:bg-ink" aria-hidden="true">
              <span className="block h-full rounded-sm bg-brand-secondary dark:bg-line-strong" style={{ width: `${Math.max((s.value / Math.max(steps[0].value, 1)) * 100, 1)}%` }} />
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
};
