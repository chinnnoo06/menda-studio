import type { TCompaniesResponse } from '@/types/admin';
import { cn } from '@/utils/cn';
import { COMPANY_FILTERS, type TCompanyFilter } from '@/utils/data/admin/companies';
import { IconAlert, IconPlus } from '@/components/dashboard/icons/icons';
import { AccessNotice } from '@/components/dashboard/access/AccessNotice';
import { Screen } from '@/components/dashboard/layout/Screen';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { LinkTabs } from '@/components/dashboard/ui/LinkTabs';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL } from '@/components/dashboard/ui/table/styles';
import { CompanyName } from './CompanyName';
import { CompanyOwner } from './CompanyOwner';
import { CompanySources } from './CompanySources';
import { CompanyStatus } from './CompanyStatus';

type TCompaniesListProps = {
  data: TCompaniesResponse;
  filter: TCompanyFilter;
  error: boolean;
  /** Al volver del alta de una empresa. */
  created: boolean;
};

/** Lista de empresas del admin: logo, nombre, dominio, estado, fuentes y el cliente con su último acceso. */
export const CompaniesList = ({ data, filter, error, created }: TCompaniesListProps) => {
  const total = data.totalCount ?? data.items.length;
  const empty = !error && data.items.length === 0;
  return (
    <Screen
      title="Empresas"
      subtitle="Cada empresa con panel. Aquí configuras su marca, sus fuentes y quién entra."
      withoutBottomNav
      actions={
        <LinkButton href="/admin/empresas/nueva" width="responsive" className="shrink-0">
          <IconPlus className={cn(BUTTON_ICON, 'size-5 lg:size-5')} />
          Agregar empresa
        </LinkButton>
      }
    >
      <section className="col-span-12 rounded-2xl border border-line bg-surface px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-5 dark:border-ink dark:bg-surface/3">
        {created && <AccessNotice tone="info">Listo, creaste la empresa. Entra a configurarla para conectar sus fuentes, definir qué cuenta como contacto y, al final, invitar al cliente.</AccessNotice>}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <LinkTabs
            label="Filtrar por estado"
            value={filter}
            options={COMPANY_FILTERS.map((f) => ({ ...f, href: f.id === 'todas' ? '/admin/empresas' : `/admin/empresas?estado=${f.id}` }))}
          />
          {!error && (
            <p className="text-sm text-steel dark:text-haze lg:text-sm">
              {total} {total === 1 ? 'empresa' : 'empresas'}
            </p>
          )}
        </div>

        {error ? (
          <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-mist px-3.5 py-3 text-sm text-charcoal dark:bg-surface/3 dark:text-haze lg:text-sm">
            <IconAlert className="mt-px size-5 shrink-0" />
            No pudimos cargar las empresas. Vuelve a intentar en unos minutos.
          </p>
        ) : empty ? (
          <EmptyState>{filter === 'todas' ? 'Todavía no hay empresas. Agrega la primera para armar su panel.' : `No hay empresas ${filter}.`}</EmptyState>
        ) : (
          <>
            {/* En celular cada empresa va apilada; desde tablet, la tabla. */}
            <ul className="divide-y divide-cloud border-t border-cloud md:hidden dark:divide-ink dark:border-ink">
              {data.items.map((c) => (
                <li key={c.id} className="flex flex-col gap-3 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <CompanyName company={c} />
                    <CompanyStatus company={c} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <CompanySources company={c} />
                    <CompanyOwner company={c} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden md:block">
              <Table columns={[{ title: 'Empresa' }, { title: 'Estado' }, { title: 'Fuentes' }, { title: 'Cliente' }, { title: 'Configurar', align: 'end' }]} minWidth="min-w-180">
                {data.items.map((c) => (
                  <tr key={c.id}>
                    <td className={cn(CELL, 'max-w-64')}>
                      <CompanyName company={c} />
                    </td>
                    <td className={CELL}>
                      <CompanyStatus company={c} />
                    </td>
                    <td className={CELL}>
                      <CompanySources company={c} />
                    </td>
                    <td className={cn(CELL, 'max-w-56')}>
                      <CompanyOwner company={c} />
                    </td>
                    <td className={cn(CELL, 'text-end')}>
                      <LinkButton href={`/admin/empresas/${c.id}`} variant="secondary" className="px-3 py-2" aria-label={`Configurar ${c.name}`}>
                        Configurar
                      </LinkButton>
                    </td>
                  </tr>
                ))}
              </Table>
            </div>
          </>
        )}
      </section>
    </Screen>
  );
};
