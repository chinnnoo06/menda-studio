import type { TSource, TSourceStatus } from '@/types/analytics';
import { SOURCE_NAME } from '@/utils/sources';
import { IconAlert, IconDisconnected } from '@/components/dashboard/icons/icons';
import { Notice } from './Notice';

type TSourceNoticeProps = { source: TSource; status: TSourceStatus; onBrand?: boolean; className?: string };

/** Fuente sin conectar (en gris, nunca un 0 como si fuera dato real) o con error. Con "ok" no muestra nada. */
export const SourceNotice = ({ source, status, onBrand, className }: TSourceNoticeProps) => {
  if (status === 'off') {
    return (
      <Notice icon={<IconDisconnected />} onBrand={onBrand} className={className}>
        Todavía no conectamos {SOURCE_NAME[source]} a tu sitio. Lo hace Menda.
      </Notice>
    );
  }
  if (status === 'error') {
    return (
      <Notice icon={<IconAlert />} onBrand={onBrand} className={className}>
        No pudimos traer estos datos ahora. Vuelve a intentar en unos minutos.
      </Notice>
    );
  }
  return null;
};
