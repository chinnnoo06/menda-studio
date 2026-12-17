import { Link } from 'react-router';
import type { TCompanyDetail } from '@/types/admin';
import { brandVariables } from '@/utils/brand';
import { COMPANY_TABS, type TCompanyExample, type TCompanyTab } from '@/utils/data/admin/company';
import { IconArrow } from '@/components/dashboard/icons/icons';
import { CompanyLogo } from '@/components/dashboard/layout/CompanyLogo';
import { AccentRule } from '@/components/dashboard/ui/AccentRule';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { LinkTabs } from '@/components/dashboard/ui/LinkTabs';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';
import { CompanyStatusBadge } from '../companies/CompanyStatusBadge';
import { ContactsTab } from './ContactsTab';
import { DataTab } from './DataTab';
import { SectionsTab } from './SectionsTab';
import { SourcesTab } from './SourcesTab';
import { UsersTab } from './UsersTab';

type TCompanySettingsProps = { company: TCompanyDetail; tab: TCompanyTab; example: TCompanyExample | null };

/** Configuración de una empresa: encabezado con su marca, pestañas en la URL (?pestana=) y la pestaña elegida. */
export const CompanySettings = ({ company, tab, example }: TCompanySettingsProps) => {
  const brand = { name: company.name, domain: company.domain, ...company.branding };
  const base = `/admin/empresas/${company.id}`;
  const saveFails = example === 'error-al-guardar';
  return (
    <div className="mx-auto max-w-(--breakpoint-2xl) p-4 pb-6 md:p-6">
      <Link to="/admin/empresas" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-steel hover:text-ink dark:text-haze dark:hover:text-surface/90 lg:text-sm">
        <IconArrow className="size-4 rotate-180" />
        Empresas
      </Link>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span style={brandVariables(brand)}>
            <CompanyLogo brand={brand} className="size-14 text-2xl lg:text-2xl" />
          </span>
          <div className="min-w-0">
            <AccentRule />
            <div className="flex flex-wrap items-center gap-2">
              <SectionTitle className="truncate">{company.name}</SectionTitle>
              <CompanyStatusBadge suspended={company.isSuspended} />
            </div>
            <a href={`https://${company.domain}`} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-block text-sm text-steel hover:underline dark:text-haze lg:text-sm">
              {company.domain}
            </a>
          </div>
        </div>
        <LinkButton href={`${base}/panel/resumen`} variant="secondary" width="responsive" className="shrink-0">
          Ver como cliente
        </LinkButton>
      </div>

      <div className="mb-6">
        <LinkTabs scrollable label="Configuración de la empresa" value={tab} options={COMPANY_TABS.map((t) => ({ ...t, href: t.id === 'datos' ? base : `${base}?pestana=${t.id}` }))} />
      </div>

      {tab === 'datos' && <DataTab key={company.id} company={company} saveFails={saveFails} />}
      {tab === 'fuentes' && <SourcesTab key={company.id} company={company} testFails={example === 'prueba-falla'} saveFails={saveFails} />}
      {tab === 'contactos' && <ContactsTab key={company.id} company={company} zeroCount={example === 'conteo-cero'} saveFails={saveFails} />}
      {tab === 'secciones' && <SectionsTab key={company.id} company={company} saveFails={saveFails} />}
      {tab === 'usuarios' && <UsersTab key={company.id} company={company} />}
    </div>
  );
};
