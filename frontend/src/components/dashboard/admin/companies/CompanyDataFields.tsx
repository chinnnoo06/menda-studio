import { useId } from 'react';
import { cn } from '@/utils/cn';
import type { TPlan } from '@/types/admin';
import { normalizeDomain } from '@/utils/adminValidation';
import { PLANS } from '@/utils/data/admin/newCompany';
import { IconChevron } from '@/components/dashboard/icons/icons';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';

export type TCompanyData = { name: string; domain: string; plan: TPlan };

type TCompanyDataFieldsProps = {
  value: TCompanyData;
  onChange: (value: TCompanyData) => void;
  errors: { name?: string; domain?: string };
  /** Solo en el alta; después se cambia en "Secciones del sitio". */
  blog?: { value: boolean; onChange: (value: boolean) => void };
};

/** Nombre, dominio, plan y (en el alta) si tiene blog. Los usan el alta y la pestaña "Datos y marca". */
export const CompanyDataFields = ({ value, onChange, errors, blog }: TCompanyDataFieldsProps) => {
  const id = useId();
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field id={`${id}-nombre`} label="Nombre" error={errors.name}>
        <input
          id={`${id}-nombre`}
          value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
          autoComplete="organization"
          placeholder="DILAE"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${id}-nombre-nota` : undefined}
          className={cn(INPUT, errors.name && INPUT_ERROR)}
        />
      </Field>
      <Field id={`${id}-dominio`} label="Dominio" help="Sin https:// ni www." error={errors.domain}>
        <input
          id={`${id}-dominio`}
          value={value.domain}
          onChange={(e) => onChange({ ...value, domain: e.target.value })}
          onBlur={(e) => onChange({ ...value, domain: normalizeDomain(e.target.value) })}
          inputMode="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="empresa.com.mx"
          aria-invalid={errors.domain ? true : undefined}
          aria-describedby={`${id}-dominio-nota`}
          className={cn(INPUT, errors.domain && INPUT_ERROR)}
        />
      </Field>
      <Field id={`${id}-plan`} label="Plan" help={PLANS.find((p) => p.id === value.plan)?.detail}>
        <div className="relative">
          <select id={`${id}-plan`} value={value.plan} onChange={(e) => onChange({ ...value, plan: e.target.value as TPlan })} aria-describedby={`${id}-plan-nota`} className={cn(INPUT, 'appearance-none pe-11')}>
            {PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <IconChevron className="pointer-events-none absolute end-3.5 top-1/2 size-5 -translate-y-1/2 text-steel dark:text-haze" />
        </div>
      </Field>
      {blog && (
        <div className="sm:pt-8">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal dark:text-haze lg:text-sm">
            <Checkbox checked={blog.value} onChange={(e) => blog.onChange(e.target.checked)} aria-describedby={`${id}-blog-nota`} />
            <span>
              <span className="block font-medium">La empresa tiene blog</span>
              <span id={`${id}-blog-nota`} className="mt-0.5 block text-xs text-steel dark:text-haze lg:text-xs">
                Agrega la pantalla de Blog a su panel.
              </span>
            </span>
          </label>
        </div>
      )}
    </div>
  );
};
