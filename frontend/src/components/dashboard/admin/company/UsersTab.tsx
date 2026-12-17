import { useState } from 'react';
import type { TCompanyDetail } from '@/types/admin';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { InvitationLink } from './InvitationLink';
import { NewInvitation } from './NewInvitation';
import { OwnerCard } from './OwnerCard';

/**
 * Pestaña "Usuarios": el dueño de la empresa y su invitación. La API lista las invitaciones de
 * todas las empresas juntas, así que la lista (y revocar) vive en /admin/invitaciones.
 */
export const UsersTab = ({ company }: { company: TCompanyDetail }) => {
  const [link, setLink] = useState<string | null>(null);
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <OwnerCard company={company} />
      <Card
        title="Invitación"
        meaning="Con el enlace, el cliente crea su cuenta: su nombre, su correo y su contraseña. Cada enlace sirve una sola vez y vence en 72 horas."
        actions={
          <LinkButton href="/admin/invitaciones" variant="secondary" width="responsive" className="shrink-0">
            Ver invitaciones
          </LinkButton>
        }
      >
        {link ? (
          <InvitationLink link={link} />
        ) : company.owner ? (
          <p className="text-sm text-steel dark:text-haze lg:text-sm">{company.owner.fullName} ya tiene acceso. Por ahora no se puede invitar a otra persona.</p>
        ) : (
          <NewInvitation onCreated={setLink} />
        )}
      </Card>
    </div>
  );
};
