import { cn } from '@/utils/cn';
import type { TBrandingResponse } from '@/types/analytics';
import { CompanyLogo } from './CompanyLogo';

type TCompanyBrandProps = {
  brand: TBrandingResponse;
  /** Clases para esconder el nombre y el dominio en algún tamaño. */
  hideTextClassName?: string;
  onBrand?: boolean;
};

/** Logo, nombre y dominio de la empresa. */
export const CompanyBrand = ({ brand, hideTextClassName, onBrand }: TCompanyBrandProps) => (
  <span className="flex min-w-0 items-center gap-3">
    <CompanyLogo brand={brand} className="size-10" onBrand={onBrand} />
    <span className={cn('min-w-0', hideTextClassName)}>
      <span className={cn('block truncate text-base font-semibold dark:text-surface/90 lg:text-base', onBrand ? 'text-brand-primary-contrast' : 'text-ink')}>{brand.name}</span>
      <span className={cn('block truncate text-xs dark:text-haze lg:text-xs', onBrand ? 'text-brand-primary-contrast/65' : 'text-steel')}>{brand.domain}</span>
    </span>
  </span>
);
