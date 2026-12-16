import { IconAlert } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';

/**
 * Empresa suspendida: el cliente tiene sesión, pero la API responde 403 COMPANY_SUSPENDED en todo
 * el panel. El motivo de la suspensión es interno de Menda: aquí no se muestra.
 */
export const CompanyPaused = ({ company, whatsapp }: { company: string; whatsapp: string }) => (
  <div>
    <AccessIcon>
      <IconAlert className="size-6 lg:size-6" />
    </AccessIcon>
    <AccessHeader title={`El panel de ${company} está en pausa`}>
      Por ahora no puedes ver tus cifras. No se pierde nada: tus datos siguen guardados y vuelven a aparecer en cuanto Menda reactive el panel.
    </AccessHeader>
    <div className="flex flex-col gap-3">
      <LinkButton href={whatsapp} width="full" className="py-3">
        Escribir a Menda por WhatsApp
      </LinkButton>
      {/* Aquí irá POST /auth/logout antes de volver al inicio de sesión. */}
      <LinkButton href="/iniciar-sesion" variant="secondary" width="full" className="py-3">
        Cerrar sesión
      </LinkButton>
    </div>
  </div>
);
