import { useState } from 'react';
import { cn } from '@/utils/cn';
import type { TCompanyDetail } from '@/types/admin';
import { focusFirstError } from '@/utils/adminValidation';
import { CHANNELS } from '@/utils/data/admin/company';
import { IconPlus } from '@/components/dashboard/icons/icons';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { contactErrors, type TContactRow } from './contactRows';
import { ContactRow } from './ContactRow';
import { SaveFooter } from './SaveFooter';
import { useSave } from './useSave';

const NO_ERRORS = { channel: undefined, label: undefined, rule: undefined };

type TContactsTabProps = { company: TCompanyDetail; zeroCount: boolean; saveFails: boolean };

/** Pestaña "Contactos": qué cuenta como contacto. Cada canal es un evento clave de GA4. */
export const ContactsTab = ({ company, zeroCount, saveFails }: TContactsTabProps) => {
  const [rows, setRows] = useState<TContactRow[]>(company.conversionDefinitions);
  const [nextId, setNextId] = useState(-1);
  const [attempted, setAttempted] = useState(false);
  const { saving, saved, error, save, changed } = useSave(saveFails);
  const free = CHANNELS.filter((c) => !rows.some((r) => r.channel === c.id));
  const hasErrors = rows.some((r) => Object.values(contactErrors(r, rows)).some(Boolean));

  const add = () => {
    const c = free[0];
    if (!c) return;
    setRows((x) => [...x, { id: nextId, channel: c.id, label: c.label, source: 'ga4', rule: c.event, isActive: true, isNew: true }]);
    setNextId((n) => n - 1);
    changed();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors) {
      focusFirstError();
      return;
    }
    // Aquí irán POST, PATCH y DELETE en /admin/companies/:companyId/conversions según lo que cambió.
    save(() => setRows((x) => x.map((r, i) => (r.isNew ? { ...r, id: 100 + i, isNew: false } : r))));
  };

  return (
    <form noValidate onSubmit={submit} aria-busy={saving} onChange={changed}>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <Card
          title="Qué cuenta como contacto"
          meaning="Cada canal es un evento clave de GA4 que el sitio manda cuando alguien escribe o llama. Abrir el chat no cuenta: solo enviar el primer mensaje."
          actions={
            <ActionButton variant="secondary" width="responsive" onClick={add} disabled={free.length === 0} className="shrink-0">
              <IconPlus className={cn(BUTTON_ICON, 'size-5 lg:size-5')} />
              Agregar contacto
            </ActionButton>
          }
        >
          {rows.length === 0 ? (
            <EmptyState>Todavía no hay contactos. Mientras no haya, la cifra de contactos del panel sale vacía.</EmptyState>
          ) : (
            <ul className="divide-y divide-cloud border-t border-cloud pt-5 dark:divide-ink dark:border-ink">
              {rows.map((r) => (
                <ContactRow
                  key={r.id}
                  row={r}
                  errors={attempted ? contactErrors(r, rows) : NO_ERRORS}
                  onChange={(n) => setRows((x) => x.map((o) => (o.id === r.id ? n : o)))}
                  onRemove={() => {
                    setRows((x) => x.filter((o) => o.id !== r.id));
                    changed();
                  }}
                  zero={zeroCount}
                />
              ))}
            </ul>
          )}
        </Card>
      </div>
      <SaveFooter saving={saving} saved={saved} error={error} />
    </form>
  );
};
