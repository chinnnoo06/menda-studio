import { useSearchParams } from 'react-router';
import { readPeriod, withPeriod } from '@/utils/period';
import { USES_PERIOD } from './nav';
import { usePanelRoute } from './panelRoute';

/** El periodo elegido, leído de ?periodo= (30 días si no viene). */
export const usePeriod = () => readPeriod(useSearchParams()[0].get('periodo'));

/** Enlace de navegación: las pantallas con periodo lo conservan. */
export const useNavHref = () => {
  const period = usePeriod();
  const { to } = usePanelRoute();
  return (href: string) => to(USES_PERIOD.has(href) ? withPeriod(href, period) : href);
};
