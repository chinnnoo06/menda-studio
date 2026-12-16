import { cn } from '@/utils/cn';
import type { TBrandingResponse } from '@/types/analytics';

type TCompanyLogoProps = {
  brand: TBrandingResponse;
  className?: string;
  /** Sobre el color principal va la versión del logo para fondo oscuro, también en modo claro. */
  onBrand?: boolean;
};

/** Logo de la empresa. Sin logo cargado, la inicial sobre su color principal. */
export const CompanyLogo = ({ brand, className, onBrand }: TCompanyLogoProps) => {
  if (onBrand && (brand.logoDark ?? brand.logoLight)) {
    return <img className={cn('object-contain', className)} src={brand.logoDark ?? brand.logoLight ?? ''} alt={brand.name} />;
  }
  if (brand.logoLight) {
    return (
      <>
        <img className={cn('object-contain dark:hidden', className)} src={brand.logoLight} alt={brand.name} />
        <img className={cn('hidden object-contain dark:block', className)} src={brand.logoDark ?? brand.logoLight} alt={brand.name} />
      </>
    );
  }
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-lg text-lg font-semibold dark:ring-1 dark:ring-surface/15 lg:text-lg',
        onBrand ? 'bg-brand-primary-contrast/12 text-brand-primary-contrast ring-1 ring-brand-primary-contrast/20 dark:bg-brand-primary' : 'bg-brand-primary text-brand-primary-contrast',
        className,
      )}
      aria-hidden="true"
    >
      {brand.name.charAt(0)}
    </span>
  );
};
