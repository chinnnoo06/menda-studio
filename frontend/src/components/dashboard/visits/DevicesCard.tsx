import type { TVisitsResponse } from '@/types/analytics';
import { formatInteger } from '@/utils/format';
import { RadialChart } from '@/components/dashboard/charts/RadialChart';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';

type TDevicesCardProps = { devices: TVisitsResponse['devices']; total: number };

/** Desde qué entran: celular o computadora. */
export const DevicesCard = ({ devices, total }: TDevicesCardProps) => {
  const mobile = devices.find((d) => d.device === 'celular')?.sessions ?? 0;
  const mobileShare = total ? Math.round((mobile / total) * 100) : 0;
  return (
    <Card title="Dispositivo" meaning="Desde qué entran a tu sitio: celular o computadora." className="xl:col-span-5">
      {total === 0 ? (
        <EmptyState>No hubo actividad en este periodo.</EmptyState>
      ) : (
        <>
          <RadialChart value={mobileShare} label="Desde celular" />
          <p className="mx-auto mt-2 max-w-80 text-center text-sm text-steel-dark dark:text-haze lg:text-sm">
            De cada 100 visitas, <span className="font-medium text-ink dark:text-surface/90">{mobileShare}</span> llegan desde un celular.
          </p>
          <div className="mt-5 grid grid-cols-2 divide-x divide-line border-t border-cloud pt-4 dark:divide-ink dark:border-ink">
            {devices.map((d) => (
              <div key={d.device} className="text-center">
                <p className="text-xs text-steel capitalize dark:text-haze lg:text-xs">{d.device}</p>
                <p className="mt-1 text-base font-semibold text-ink dark:text-surface/90 lg:text-base">{formatInteger(d.sessions)}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
};
