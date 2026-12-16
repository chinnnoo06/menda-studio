import type { TContactsResponse } from '@/types/analytics';
import { calculateChange, formatInteger, formatRateDecimal } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { IconContacts } from '@/components/dashboard/icons/icons';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

type TContactsHeaderProps = { data: TContactsResponse; against: string | null };

/** Contactos del periodo y "de cada 100 visitas, te contactaron", sobre el color principal. */
export const ContactsHeader = ({ data, against }: TContactsHeaderProps) => {
  const t = data.totals;
  return (
    <section aria-label="Contactos del periodo" className="col-span-12 rounded-2xl bg-brand-primary p-5 text-brand-primary-contrast md:p-6 dark:ring-1 dark:ring-surface/10">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand-primary-contrast/10">
          <IconContacts className="size-6 lg:size-6" />
        </span>
        <SectionTitle as="h2" size="question" className="text-inherit dark:text-inherit">
          ¿Te contactan?
        </SectionTitle>
      </div>
      <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-10">
        <div>
          <span className="text-sm text-brand-primary-contrast/75 lg:text-sm">Contactos</span>
          <p className="mt-2 text-heading-five font-bold text-brand-accent md:text-heading-four">{formatInteger(t.contacts.value)}</p>
          <Comparison change={calculateChange(t.contacts.value, t.contacts.previous)} against={against} onBrand className="mt-3" />
          <p className="mt-4 max-w-md text-sm text-brand-primary-contrast/75 lg:text-sm">{MEANING.contacts}</p>
        </div>
        <div className="md:border-l md:border-brand-primary-contrast/15 md:pl-10">
          <span className="text-sm text-brand-primary-contrast/75 lg:text-sm">De cada 100 visitas, te contactaron</span>
          <p className="mt-2 text-heading-five font-bold md:text-heading-four">{formatRateDecimal(t.conversionRate.value)}</p>
          <Comparison change={calculateChange(t.conversionRate.value, t.conversionRate.previous)} against={against} onBrand className="mt-3" />
          <p className="mt-4 max-w-md text-sm text-brand-primary-contrast/75 lg:text-sm">{MEANING.conversion}</p>
        </div>
      </div>
    </section>
  );
};
