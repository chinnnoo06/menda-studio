import { useId } from 'react';
import type { TAdminMe } from '@/types/admin';
import { Card } from '@/components/dashboard/ui/Card';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT } from '@/components/dashboard/ui/form/styles';

/** El nombre del admin, solo de lectura. */
export const AdminDetails = ({ admin }: { admin: TAdminMe }) => {
  const id = useId();
  return (
    <Card title="Tus datos" meaning="Así apareces en el admin y en las invitaciones que creas." className="xl:col-span-6">
      <Field id={`${id}-nombre`} label="Nombre" help="Tu nombre no se cambia desde aquí.">
        <input id={`${id}-nombre`} type="text" value={admin.name} readOnly aria-describedby={`${id}-nombre-nota`} className={INPUT} />
      </Field>
    </Card>
  );
};
