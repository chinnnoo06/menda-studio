import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { cn } from '@/utils/cn';
import type { TBrandingResponse } from '@/types/analytics';
import mendaSolidWhite from '@/assets/media/brand/menda-solida-blanco.svg';
import { SectionLabel } from '@/components/dashboard/ui/SectionLabel';
import { ACCOUNT_NAV, isActive, MAIN_NAV, type TNavItem } from './nav';
import { CompanyBrand } from './CompanyBrand';
import { CompanyLogo } from './CompanyLogo';
import { useDashboardTheme } from './dashboardTheme';
import { usePanelRoute } from './panelRoute';
import { useNavHref } from './usePeriod';

type TNavGroupProps = { title: string; items: TNavItem[]; collapsed: boolean };

const NavGroup = ({ title, items, collapsed }: TNavGroupProps) => {
  const pathname = usePanelRoute().relative(useLocation().pathname);
  const navHref = useNavHref();
  const { setSidebarOpen } = useDashboardTheme();
  // En celular y tablet el menú es un cajón: se cierra al elegir una pantalla.
  const onChoose = () => window.innerWidth < 1280 && setSidebarOpen(false);
  return (
    <div>
      <h3 className="mb-4">
        <SectionLabel variant="onBrand" className={cn('block', collapsed && 'xl:hidden')}>
          {title}
        </SectionLabel>
        <svg className={cn('mx-auto fill-current text-brand-primary-contrast/55 dark:text-haze', collapsed ? 'hidden xl:block' : 'hidden')} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.99915 10.2451C6.96564 10.2451 7.74915 11.0286 7.74915 11.9951V12.0051C7.74915 12.9716 6.96564 13.7551 5.99915 13.7551C5.03265 13.7551 4.24915 12.9716 4.24915 12.0051V11.9951C4.24915 11.0286 5.03265 10.2451 5.99915 10.2451ZM17.9991 10.2451C18.9656 10.2451 19.7491 11.0286 19.7491 11.9951V12.0051C19.7491 12.9716 18.9656 13.7551 17.9991 13.7551C17.0326 13.7551 16.2491 12.9716 16.2491 12.0051V11.9951C16.2491 11.0286 17.0326 10.2451 17.9991 10.2451ZM13.7491 11.9951C13.7491 11.0286 12.9656 10.2451 11.9991 10.2451C11.0326 10.2451 10.2491 11.0286 10.2491 11.9951V12.0051C10.2491 12.9716 11.0326 13.7551 11.9991 13.7551C12.9656 13.7551 13.7491 12.9716 13.7491 12.0051V11.9951Z"
          />
        </svg>
      </h3>
      <ul className="mb-6 flex flex-col gap-1">
        {items.map((item) => {
          const active = isActive(item.href, pathname);
          const { Icon } = item;
          return (
            <li key={item.href}>
              <Link to={navHref(item.href)} onClick={onChoose} aria-current={active ? 'page' : undefined} className={cn('group menu-item', active ? 'menu-item-active' : 'menu-item-inactive')}>
                <Icon className={active ? 'menu-item-icon-active' : 'menu-item-icon-inactive'} />
                <span className={cn('menu-item-text', collapsed && 'xl:hidden')}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

type TPanelSidebarProps = { brand: TBrandingResponse; hasBlog: boolean; hidden?: string[] };

/** Menú lateral del panel, en el color principal de la empresa. En pantallas chicas es un cajón. */
export const PanelSidebar = ({ brand, hasBlog, hidden = [] }: TPanelSidebarProps) => {
  const { to } = usePanelRoute();
  const { sidebarOpen: open, setSidebarOpen } = useDashboardTheme();
  const asideRef = useRef<HTMLElement>(null);
  const main = MAIN_NAV.filter((i) => !i.onlyWithBlog || hasBlog);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (window.innerWidth < 1280 && asideRef.current && !asideRef.current.contains(e.target as Node)) setSidebarOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, setSidebarOpen]);

  return (
    <aside
      ref={asideRef}
      className={cn(
        'sidebar sidebar-marca fixed top-0 left-0 z-9999 flex h-screen w-72.5 xl:h-auto flex-col border-r border-transparent bg-brand-primary px-5 transition-all duration-300 xl:static xl:translate-x-0 dark:border-ink dark:bg-shade',
        open ? 'translate-x-0 xl:w-22.5' : '-translate-x-full',
      )}
      aria-label="Menú del panel"
    >
      <div className={cn('flex items-center gap-2 pt-5 pb-8', open ? 'xl:justify-center' : 'justify-between')}>
        <Link to={to('/panel/resumen')} className="min-w-0">
          <span className={cn(open && 'xl:hidden')}>
            <CompanyBrand brand={brand} onBrand />
          </span>
          <CompanyLogo brand={brand} onBrand className={cn('size-10', open ? 'hidden xl:flex' : 'hidden')} />
        </Link>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto duration-300 ease-linear">
        <nav aria-label="Pantallas del panel">
          <NavGroup title="Menú" items={main} collapsed={open} />
          <NavGroup title="Tu cuenta" items={ACCOUNT_NAV.filter((i) => !hidden.includes(i.href))} collapsed={open} />
        </nav>

        <div className={cn('mt-auto pt-1 pb-5', open && 'xl:hidden')}>
          <a
            href="https://menda-studio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-2xl bg-brand-primary-contrast/8 px-4 py-3 text-xs text-brand-primary-contrast/70 transition-colors hover:text-brand-primary-contrast dark:bg-surface/3 dark:text-haze dark:hover:text-line-strong lg:text-xs"
          >
            <img className="h-3 w-4" src={mendaSolidWhite} alt="" />
            <span>
              Hecho y medido por <span className="font-medium text-brand-primary-contrast dark:text-line-strong">Menda Studio</span>
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
};
