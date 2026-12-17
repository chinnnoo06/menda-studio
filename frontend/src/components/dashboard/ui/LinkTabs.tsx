import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';

type TLinkTabsProps = {
  options: { id: string; label: string; href: string }[];
  value: string;
  /** Nombre accesible del grupo. */
  label: string;
  /** Con muchas pestañas, en celular se desplazan de lado y la activa siempre queda a la vista. */
  scrollable?: boolean;
};

const TAB = {
  active: 'bg-surface text-night shadow-theme-xs dark:bg-ink dark:text-surface',
  inactive: 'text-steel hover:text-night dark:text-haze dark:hover:text-surface',
} as const;

const PILL = 'flex items-center gap-0.5 rounded-lg bg-cloud p-0.5 dark:bg-night';

/** Pestañas en una pastilla gris, como enlaces: la pestaña o el filtro viven en la URL. */
export const LinkTabs = ({ options, value, label, scrollable }: TLinkTabsProps) => {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const n = nav.current;
    const active = n?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!scrollable || !n || !active) return;
    const hidden = active.offsetLeft + active.offsetWidth > n.scrollLeft + n.clientWidth || active.offsetLeft < n.scrollLeft;
    if (hidden) n.scrollLeft = active.offsetLeft - (n.clientWidth - active.offsetWidth) / 2;
  }, [value, scrollable]);

  const tabs = options.map((o) => (
    <Link
      key={o.id}
      to={o.href}
      preventScrollReset
      aria-current={value === o.id ? 'page' : undefined}
      className={cn('flex h-8 flex-1 items-center justify-center rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors sm:flex-none lg:text-sm', value === o.id ? TAB.active : TAB.inactive)}
    >
      {o.label}
    </Link>
  ));

  if (!scrollable) {
    return (
      <nav aria-label={label} className={cn(PILL, 'w-full sm:w-auto')}>
        {tabs}
      </nav>
    );
  }
  return (
    <nav ref={nav} aria-label={label} className="no-scrollbar relative max-w-full overflow-x-auto">
      <div className={cn(PILL, 'w-max min-w-full sm:min-w-0')}>{tabs}</div>
    </nav>
  );
};
