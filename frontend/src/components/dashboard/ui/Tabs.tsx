import { cn } from '@/utils/cn';

type TTabsProps<T extends string> = {
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Nombre accesible del grupo de pestañas. */
  label: string;
};

const TAB = {
  active: 'bg-surface text-night shadow-theme-xs dark:bg-ink dark:text-surface',
  inactive: 'text-steel hover:text-night dark:text-haze dark:hover:text-surface',
} as const;

/** Pestañas en una pastilla gris (para cambiar la vista de una gráfica o una tabla). */
export const Tabs = <T extends string>({ options, value, onChange, label }: TTabsProps<T>) => (
  <div role="tablist" aria-label={label} className="flex w-full items-center gap-0.5 overflow-x-auto rounded-lg bg-cloud p-0.5 sm:w-auto dark:bg-night">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        role="tab"
        aria-selected={value === o.id}
        onClick={() => onChange(o.id)}
        className={cn('h-8 flex-1 rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors sm:flex-none lg:text-sm', value === o.id ? TAB.active : TAB.inactive)}
      >
        {o.label}
      </button>
    ))}
  </div>
);
