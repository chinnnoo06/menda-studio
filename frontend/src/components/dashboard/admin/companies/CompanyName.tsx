import { Link } from 'react-router';
import type { TCompanyListItem } from '@/types/admin';
import { brandVariables } from '@/utils/brand';
import { CompanyLogo } from '@/components/dashboard/layout/CompanyLogo';

/** Logo, nombre y dominio de una empresa de la lista, con enlace a su configuración. */
export const CompanyName = ({ company: c }: { company: TCompanyListItem }) => {
  const brand = { name: c.name, domain: c.domain, ...c.branding, secondaryColor: null, accentColor: null };
  return (
    <Link to={`/admin/empresas/${c.id}`} className="group flex min-w-0 items-center gap-3">
      <span style={brandVariables(brand)}>
        <CompanyLogo brand={brand} className="size-10" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-ink group-hover:underline dark:text-surface/90 lg:text-sm">{c.name}</span>
        <span className="block truncate text-xs text-steel dark:text-haze lg:text-xs">{c.domain}</span>
      </span>
    </Link>
  );
};
