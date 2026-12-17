import { Link } from 'react-router';
import type { TCompanyDetail } from '@/types/admin';
import { IconArrow, IconEye } from '@/components/dashboard/icons/icons';

/** Franja de "Ver como cliente": recuerda que es el panel de otra empresa, visto desde el admin. */
export const ClientViewStrip = ({ company }: { company: TCompanyDetail }) => (
  <div role="region" aria-label="Vista de admin" className="flex shrink-0 flex-col gap-1 bg-ink px-4 py-2.5 text-sm text-surface sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-6 dark:bg-night-deep dark:ring-1 dark:ring-surface/10 lg:text-sm">
    <p className="flex items-center gap-2">
      <IconEye className="size-4 shrink-0" />
      <span>
        Estás viendo el panel de <strong className="font-semibold">{company.name}</strong> como admin.
        {company.isSuspended && ' El cliente no puede entrar: la empresa está suspendida.'}
      </span>
    </p>
    <Link to={`/admin/empresas/${company.id}`} className="inline-flex shrink-0 items-center gap-1.5 font-medium text-surface/80 underline-offset-4 hover:text-surface hover:underline">
      Volver a la configuración
      <IconArrow className="size-4" />
    </Link>
  </div>
);
