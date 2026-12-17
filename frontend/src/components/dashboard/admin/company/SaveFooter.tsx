import { ErrorNotice } from '@/components/dashboard/notices/ErrorNotice';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { SuccessMessage } from '@/components/dashboard/ui/form/SuccessMessage';

type TSaveFooterProps = { saving: boolean; saved: boolean; error: string | null; text?: string };

/** Pie de cada pestaña: el aviso y el único botón principal de la pantalla. */
export const SaveFooter = ({ saving, saved, error, text = 'Guardar cambios' }: TSaveFooterProps) => (
  <div className="mt-6 flex flex-col gap-3">
    {error && <ErrorNotice>{error}</ErrorNotice>}
    <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
      {saved && <SuccessMessage>Cambios guardados.</SuccessMessage>}
      <ActionButton type="submit" width="responsive" loading={saving}>
        {text}
      </ActionButton>
    </div>
  </div>
);
