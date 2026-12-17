import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { cn } from '@/utils/cn';
import { DropdownPanel } from '@/components/dashboard/ui/dropdown/DropdownPanel';
import { useDropdown } from '@/components/dashboard/ui/dropdown/useDropdown';
import { IconCalendar, IconCheck, IconChevron } from '@/components/dashboard/icons/icons';
import { DEFAULT_PERIOD, PERIOD_NAME, PERIODS, type TPeriod } from '@/utils/period';
import { usePeriod } from './usePeriod';

/** Selector del periodo: cambia ?periodo= en la URL. */
export const PeriodSelector = ({ className }: { className?: string }) => {
  const period = usePeriod();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const { open, setOpen, toggle, trigger, root } = useDropdown();

  const choose = (p: TPeriod) => {
    const q = new URLSearchParams(params);
    if (p === DEFAULT_PERIOD) q.delete('periodo');
    else q.set('periodo', p);
    const s = q.toString();
    navigate(s ? `${pathname}?${s}` : pathname, { preventScrollReset: true });
    setOpen(false);
  };

  return (
    <div className={cn('relative', className)} ref={root}>
      <button
        type="button"
        ref={trigger}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Periodo: ${PERIOD_NAME[period]}`}
        className="inline-flex h-11 w-full items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-3.5 text-sm font-medium text-charcoal shadow-theme-xs transition-colors select-none hover:bg-mist hover:text-ink focus-visible:ring-3 focus-visible:ring-line-strong/50 focus-visible:outline-hidden xl:w-auto dark:border-charcoal dark:bg-ink dark:text-line-strong dark:hover:bg-charcoal/50 dark:hover:text-surface lg:text-sm"
      >
        <IconCalendar className="size-5 lg:size-5 shrink-0 text-steel dark:text-haze" />
        <span className="flex-1 text-left whitespace-nowrap">{PERIOD_NAME[period]}</span>
        <IconChevron className={cn('size-5 lg:size-5 shrink-0 text-steel transition-transform duration-200 dark:text-haze', open && 'rotate-180')} />
      </button>
      <DropdownPanel
        open={open}
        anchorRef={trigger}
        placement="bottom-start"
        role="listbox"
        aria-label="Elige el periodo"
        className="fixed z-50 flex w-60 flex-col gap-0.5 rounded-2xl border border-line bg-surface p-2 shadow-theme-lg outline-none dark:border-ink dark:bg-night"
      >
        {PERIODS.map((p) => {
          const active = p === period;
          return (
            <button
              key={p}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => choose(p)}
              className={cn(
                'flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors lg:text-sm',
                active ? 'bg-cloud text-ink dark:bg-surface/5 dark:text-surface/90' : 'text-charcoal hover:bg-cloud dark:text-line-strong dark:hover:bg-surface/5',
              )}
            >
              {PERIOD_NAME[p]}
              {active && <IconCheck className="size-5 lg:size-5 text-charcoal dark:text-line-strong" />}
            </button>
          );
        })}
      </DropdownPanel>
    </div>
  );
};
