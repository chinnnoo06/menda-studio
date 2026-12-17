import { cn } from '@/utils/cn';
import type { TBrandingResponse } from '@/types/analytics';
import { HEX_COLOR } from '@/utils/adminValidation';
import { brandVariables } from '@/utils/brand';
import { IconContacts, IconGoogle, IconSummary, IconVisits } from '@/components/dashboard/icons/icons';
import { CompanyBrand } from '@/components/dashboard/layout/CompanyBrand';
import type { TBrandForm } from './brandForm';

const MENU = [
  { label: 'Resumen', Icon: IconSummary },
  { label: 'En Google', Icon: IconGoogle },
  { label: 'Visitas', Icon: IconVisits },
  { label: 'Contactos', Icon: IconContacts },
];

/** Barras de ejemplo de la tarjeta de contactos; la última es el periodo actual. */
const BARS = [38, 52, 44, 61, 74];

const color = (v: string) => (HEX_COLOR.test(v.trim()) ? v.trim() : null);

type TBrandPreviewProps = { name: string; domain: string; brand: TBrandForm };

/** Miniatura del Resumen con el logo y los colores que se están eligiendo. */
export const BrandPreview = ({ name, domain, brand }: TBrandPreviewProps) => {
  const b: TBrandingResponse = {
    name: name.trim() || 'Tu empresa',
    domain: domain.trim() || 'empresa.com',
    logoLight: brand.logoLight?.url ?? null,
    logoDark: brand.logoDark?.url ?? brand.logoLight?.url ?? null,
    primaryColor: color(brand.primaryColor),
    secondaryColor: color(brand.secondaryColor),
    accentColor: color(brand.accentColor),
  };
  return (
    <figure className="@container">
      <div style={brandVariables(b)} className="overflow-hidden rounded-xl border border-line bg-mist dark:border-ink dark:bg-night" aria-hidden="true">
        <div className="flex min-h-72">
          <div className="hidden w-48 shrink-0 flex-col gap-5 border-e border-line bg-surface p-4 @xl:flex dark:border-ink dark:bg-shade">
            <CompanyBrand brand={b} />
            <ul className="flex flex-col gap-1">
              {MENU.map(({ label, Icon }, i) => (
                <li key={label} className={cn('menu-item text-xs lg:text-xs', i === 0 ? 'menu-item-active' : 'menu-item-inactive')}>
                  <Icon className={cn('size-5', i === 0 ? 'menu-item-icon-active' : 'menu-item-icon-inactive')} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
            <div className="@xl:hidden">
              <CompanyBrand brand={b} />
            </div>
            <div className="rounded-xl bg-brand-primary p-4 text-brand-primary-contrast dark:ring-1 dark:ring-surface/10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs opacity-75 lg:text-xs">Contactos</p>
                  <p className="mt-1 text-3xl font-semibold text-brand-accent lg:text-3xl">74</p>
                  <p className="mt-1 text-xs opacity-75 lg:text-xs">▲ 21% contra los 30 días anteriores</p>
                </div>
                <div className="flex h-16 w-28 shrink-0 items-end gap-1.5">
                  {BARS.map((bar, i) => (
                    <span key={i} className={cn('flex-1 rounded-t-md', i === BARS.length - 1 ? 'bg-brand-accent' : 'bg-brand-primary-contrast/25')} style={{ height: `${(bar / 74) * 100}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Te encuentran en Google', 'Entran a tu sitio'].map((t) => (
                <div key={t} className="rounded-xl border border-line bg-surface p-3 dark:border-ink dark:bg-surface/3">
                  <p className="text-xs text-steel dark:text-haze lg:text-xs">{t}</p>
                  <div className="mt-3 flex h-8 items-end gap-1">
                    {[40, 65, 50, 80, 70, 90].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t-sm bg-brand-secondary dark:bg-line-strong" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <span className="inline-flex w-fit items-center rounded-[10px] bg-brand-accent px-3 py-2 text-xs font-semibold text-brand-accent-contrast lg:text-xs">Ver todos los contactos</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-steel dark:text-haze lg:text-xs">Así se verá el panel del cliente. Cambia el modo oscuro arriba para ver el otro logo.</figcaption>
    </figure>
  );
};
