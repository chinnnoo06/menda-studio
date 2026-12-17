import type { TAdminMe } from '@/types/admin';
import type { TAccountExample } from '@/utils/data/admin/account';
import { ChangeEmail } from '@/components/dashboard/account/ChangeEmail';
import { Screen } from '@/components/dashboard/layout/Screen';
import { AdminDetails } from './AdminDetails';
import { AdminPassword } from './AdminPassword';

/** Mi cuenta del admin: nombre (solo lectura), cambio de correo con confirmación y contraseña. */
export const AdminAccount = ({ admin, example }: { admin: TAdminMe; example: TAccountExample | null }) => (
  <Screen title="Mi cuenta" subtitle="Tu correo y tu contraseña del admin.">
    <AdminDetails admin={admin} />
    <ChangeEmail
      email={admin.email}
      pending={admin.pendingEmail}
      meaning="Con este correo entras al admin y te llegan los enlaces para recuperar tu contraseña."
      placeholder="tu@menda-studio.com"
      failure={example === 'correo-en-uso' ? 'inUse' : example === 'error' ? 'error' : null}
      className="xl:col-span-6"
    />
    <AdminPassword example={example} />
  </Screen>
);
