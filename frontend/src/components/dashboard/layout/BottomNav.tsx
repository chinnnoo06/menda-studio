import { Link, useLocation } from 'react-router';
import { cn } from '@/utils/cn';
import { ACCOUNT_NAV, isActive, MAIN_NAV } from './nav';
import { useDashboardTheme } from './dashboardTheme';
import { usePanelRoute } from './panelRoute';
import { useNavHref } from './usePeriod';

type TBottomNavProps = { hasBlog: boolean; hidden?: string[] };

const itemClass = (active: boolean) =>
  cn('flex flex-1 flex-col items-center gap-1 py-2 text-[11px] lg:text-[11px] font-medium transition-colors', active ? 'text-brand-primary dark:text-surface' : 'text-steel dark:text-haze');

/** Navegación del celular: las 4 preguntas y "Más", que abre el menú completo. */
export const BottomNav = ({ hasBlog, hidden = [] }: TBottomNavProps) => {
  const pathname = usePanelRoute().relative(useLocation().pathname);
  const navHref = useNavHref();
  const { setSidebarOpen } = useDashboardTheme();
  const fixed = MAIN_NAV.filter((i) => !i.onlyWithBlog);
  const inMore = [...MAIN_NAV.filter((i) => i.onlyWithBlog && hasBlog), ...ACCOUNT_NAV.filter((i) => !hidden.includes(i.href))];
  const moreActive = inMore.some((i) => isActive(i.href, pathname));

  return (
    <nav aria-label="Pantallas del panel" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden dark:border-ink dark:bg-night">
      <ul className="flex">
        {fixed.map(({ href, short, Icon }) => {
          const active = isActive(href, pathname);
          return (
            <li key={href} className="flex flex-1">
              <Link to={navHref(href)} aria-current={active ? 'page' : undefined} className={itemClass(active)}>
                <Icon className="size-6 lg:size-6" />
                {short}
              </Link>
            </li>
          );
        })}
        <li className="flex flex-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen((o) => !o);
            }}
            className={itemClass(moreActive)}
          >
            <svg className="size-6 lg:size-6" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            Más
          </button>
        </li>
      </ul>
    </nav>
  );
};
