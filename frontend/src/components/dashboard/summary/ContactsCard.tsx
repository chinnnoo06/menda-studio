import type { TSourceStatus, TSummaryResponse } from '@/types/analytics';
import { calculateChange, formatInteger } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { IconArrow, IconContacts } from '@/components/dashboard/icons/icons';
import { PanelLink } from '@/components/dashboard/layout/PanelLink';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { NoActivity } from '@/components/dashboard/notices/NoActivity';
import { SourceNotice } from '@/components/dashboard/notices/SourceNotice';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';
import { ContactsBars } from './ContactsBars';

type TContactsCardProps = {
  contacts: TSummaryResponse['contacts'];
  status: TSourceStatus;
  against: string | null;
  href: string;
};

/** Los contactos arriba del resumen: la única cifra con el color de acento. */
export const ContactsCard = ({ contacts, status, against, href }: TContactsCardProps) => {
  const hasData = status === 'ok';
  const noActivity = hasData && contacts.series.every((p) => p.value === 0);
  return (
    <section aria-labelledby="titulo-contactos" className="col-span-12 rounded-2xl bg-brand-primary p-5 text-brand-primary-contrast md:p-6 dark:ring-1 dark:ring-surface/10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-primary-contrast/10">
              <IconContacts className="size-6 lg:size-6" />
            </span>
            <SectionTitle as="h2" size="question" id="titulo-contactos" className="text-inherit dark:text-inherit">
              ¿Te contactan?
            </SectionTitle>
          </div>

          <div className="mt-5">
            <span className="text-sm text-brand-primary-contrast/75 lg:text-sm">Contactos</span>
            {hasData ? (
              <>
                <p className="mt-2 text-heading-five font-bold text-brand-accent md:text-heading-four">{formatInteger(contacts.value)}</p>
                <Comparison change={calculateChange(contacts.value, contacts.previous)} against={against} onBrand className="mt-3" />
              </>
            ) : (
              <SourceNotice source="ga4" status={status} onBrand className="mt-3" />
            )}
            <p className="mt-4 text-sm text-brand-primary-contrast/75 lg:text-sm">{MEANING.contacts}</p>
          </div>

          <PanelLink href={href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline lg:text-sm">
            Ver tus contactos
            <IconArrow className="size-4 lg:size-4" />
          </PanelLink>
        </div>

        {hasData && (noActivity ? <NoActivity onBrand /> : <ContactsBars series={contacts.series} />)}
      </div>
    </section>
  );
};
