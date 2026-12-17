import type { TOwner } from '@/types/owner';
import type { TProfileExample } from '@/utils/data/panel/profile';
import { ChangeEmail } from '@/components/dashboard/account/ChangeEmail';
import { Screen } from '@/components/dashboard/layout/Screen';
import { ChangePassword } from './ChangePassword';
import { ProfileDetails } from './ProfileDetails';

/** Perfil: foto, nombre, correo (cambio con confirmación) y contraseña. */
export const Profile = ({ owner, example }: { owner: TOwner; example: TProfileExample | null }) => (
  <Screen title="Perfil" subtitle="Tu foto, tus datos y tu contraseña.">
    <ProfileDetails owner={owner} fails={example === 'error'} />
    <ChangeEmail
      email={owner.email}
      pending={owner.pendingEmail}
      meaning="Con este correo entras al panel y te llegan los avisos."
      placeholder="tu@empresa.com"
      failure={example === 'correo-en-uso' ? 'inUse' : example === 'error' ? 'error' : null}
      className="xl:col-span-6"
    />
    <ChangePassword />
  </Screen>
);
