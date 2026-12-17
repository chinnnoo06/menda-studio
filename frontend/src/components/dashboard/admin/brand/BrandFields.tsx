import type { TBrandErrors, TBrandForm } from './brandForm';
import { ColorField } from './ColorField';
import { LogoField } from './LogoField';

type TBrandFieldsProps = { value: TBrandForm; onChange: (value: TBrandForm) => void; errors: TBrandErrors };

/** Logos y colores de una empresa. Los usan el alta y la pestaña "Datos y marca". */
export const BrandFields = ({ value, onChange, errors }: TBrandFieldsProps) => {
  const set =
    <K extends keyof TBrandForm>(key: K) =>
    (v: TBrandForm[K]) =>
      onChange({ ...value, [key]: v });
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <LogoField label="Logo para fondo claro" help="El que va en el menú. PNG, JPG, SVG o WebP." background="light" value={value.logoLight} onChange={set('logoLight')} error={errors.logoLight} />
        <LogoField label="Logo para fondo oscuro" help="Para el modo oscuro. Si no hay, se usa el claro." background="dark" value={value.logoDark} onChange={set('logoDark')} error={errors.logoDark} />
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <ColorField label="Color principal" help="Menú activo y tarjeta de contactos." value={value.primaryColor} onChange={set('primaryColor')} error={errors.primaryColor} />
        <ColorField label="Color secundario" help="Gráficas y barras." value={value.secondaryColor} onChange={set('secondaryColor')} error={errors.secondaryColor} />
        <ColorField label="Color de acento" help="Cifra de contactos y botón principal." value={value.accentColor} onChange={set('accentColor')} error={errors.accentColor} />
      </div>
    </div>
  );
};
