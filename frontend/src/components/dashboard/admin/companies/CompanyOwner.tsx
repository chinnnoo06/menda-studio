import { Link } from 'react-router';
import type { TCompanyListItem } from '@/types/admin';
import { describeWhen } from '@/utils/adminDates';

/** El dueño de la empresa con su último acceso, o cómo va su invitación. */
export const CompanyOwner = ({ company: c }: { company: TCompanyListItem }) => {
  if (!c.owner) {
    return (
      <div className="text-sm lg:text-sm">
        <p className="text-charcoal dark:text-line-strong">{c.hasPendingInvitation ? 'Invitación sin aceptar' : 'Nadie tiene acceso'}</p>
        <Link
          to={c.hasPendingInvitation ? '/admin/invitaciones?estado=pendientes' : `/admin/empresas/${c.id}?pestana=usuarios`}
          className="text-xs font-medium text-ink underline-offset-4 hover:underline dark:text-surface/90 lg:text-xs"
        >
          {c.hasPendingInvitation ? 'Ver invitación' : 'Invitar al cliente'}
        </Link>
      </div>
    );
  }
  return (
    <div className="min-w-0 text-sm lg:text-sm">
      <p className="truncate text-ink dark:text-surface/90">{c.owner.fullName}</p>
      <p className="text-xs text-steel dark:text-haze lg:text-xs">
        {c.owner.lastAccessAt ? `Entró ${describeWhen(c.owner.lastAccessAt)}` : 'Todavía no entra'}
        {!c.owner.isVerified && ' · correo sin confirmar'}
      </p>
    </div>
  );
};
