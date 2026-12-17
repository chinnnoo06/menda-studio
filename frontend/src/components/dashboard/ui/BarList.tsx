type TBarListProps = {
  rows: { label: string; value: number; detail?: string }[];
  total: number;
};

/** Lista con barras de proporción (de dónde llegan, ciudades). */
export const BarList = ({ rows, total }: TBarListProps) => {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className="flex flex-col gap-4">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">
              {r.label}
              {r.detail && <span className="ms-2 text-xs font-normal text-steel dark:text-haze lg:text-xs">{r.detail}</span>}
            </span>
            <span className="shrink-0 text-sm text-charcoal dark:text-line-strong lg:text-sm">
              {r.value.toLocaleString('es-MX')} <span className="text-steel dark:text-haze">· {total ? Math.round((r.value / total) * 100) : 0}%</span>
            </span>
          </div>
          <span className="block h-2 w-full overflow-hidden rounded-sm bg-cloud dark:bg-ink" aria-hidden="true">
            <span className="block h-full rounded-sm bg-brand-secondary dark:bg-line-strong" style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
};
