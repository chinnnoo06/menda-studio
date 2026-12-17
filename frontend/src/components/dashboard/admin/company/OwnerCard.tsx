import type { TCompanyDetail } from '@/types/admin';
import { describeWhen } from '@/utils/adminDates';
import { Badge } from '@/components/dashboard/ui/Badge';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';

/** Quién entra al panel de la empresa: por ahora, una sola persona. */
export const OwnerCard = ({ company }: { company: TCompanyDetail }) => {
  const o = company.owner;
  return (
    <Card title="Quién entra al panel" meaning="Por ahora cada empresa tiene una sola persona con acceso.">
      {o ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">{o.fullName}</p>
            <p className="truncate text-sm text-steel dark:text-haze lg:text-sm">{o.email}</p>
            <p className="mt-1 text-xs text-steel dark:text-haze lg:text-xs">{o.lastAccessAt ? `Entró ${describeWhen(o.lastAccessAt)}` : 'Todavía no entra a su panel'}</p>
          </div>
          <Badge tone={o.isVerified ? 'green' : 'amber'}>{o.isVerified ? 'Cuenta activa' : 'Correo sin confirmar'}</Badge>
        </div>
      ) : (
        <EmptyState>Nadie tiene acceso todavía. Crea una invitación y mándale el enlace al cliente.</EmptyState>
      )}
    </Card>
  );
};
