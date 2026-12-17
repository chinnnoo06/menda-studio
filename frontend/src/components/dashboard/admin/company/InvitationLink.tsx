import { describeWhen } from '@/utils/adminDates';
import { NEW_INVITATION_EXPIRES } from '@/utils/data/admin/invitations';
import { CopyButton } from '@/components/dashboard/ui/buttons/CopyButton';

/** El enlace de la invitación recién creada, para copiarlo y mandárselo al cliente. */
export const InvitationLink = ({ link }: { link: string }) => (
  <div role="status" className="rounded-xl border border-line bg-mist p-4 dark:border-ink dark:bg-surface/3">
    <p className="text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">Listo. Copia el enlace y mándaselo al cliente.</p>
    <p className="mt-1 text-xs text-steel dark:text-haze lg:text-xs">Vence {describeWhen(NEW_INVITATION_EXPIRES)}. El panel todavía no lo manda por correo: mándalo tú por correo o WhatsApp.</p>
    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
      <code className="min-w-0 flex-1 truncate rounded-[10px] border border-line bg-surface px-4 py-2.5 text-sm text-ink dark:border-ink dark:bg-night dark:text-surface/90 lg:text-sm">{link}</code>
      <CopyButton text={link} label="Copiar enlace" width="responsive" />
    </div>
  </div>
);
