import { useState } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TInvitation, TInvitationsResponse } from '@/types/admin';
import { describeWhen } from '@/utils/adminDates';
import { INVITATION_FILTERS, type TInvitationFilter } from '@/utils/data/admin/invitations';
import { IconAlert } from '@/components/dashboard/icons/icons';
import { Screen } from '@/components/dashboard/layout/Screen';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { LinkTabs } from '@/components/dashboard/ui/LinkTabs';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL } from '@/components/dashboard/ui/table/styles';
import { InvitationStatusBadge } from './InvitationStatusBadge';
import { RevokeInvitation } from './RevokeInvitation';

type TInvitationsListProps = {
  data: TInvitationsResponse;
  filter: TInvitationFilter;
  error: boolean;
  /** Nombre de cada empresa por id (sale de la lista de empresas). */
  companyNames: Record<number, string>;
};

const COMPANY_LINK = 'font-medium text-ink underline-offset-4 hover:underline dark:text-surface/90';

/**
 * Todas las invitaciones (no se filtran por empresa), con su estado; las pendientes se pueden revocar.
 * Pantalla nueva: no está en el diseño, sigue el estilo de la lista de empresas.
 */
export const InvitationsList = ({ data, filter, error, companyNames }: TInvitationsListProps) => {
  const [items, setItems] = useState<TInvitation[]>(data.items);
  const revoke = (id: number) => setItems((x) => x.map((i) => (i.id === id ? { ...i, status: 'revoked' } : i)));
  const total = data.totalCount ?? items.length;
  const company = (i: TInvitation) => (
    <Link to={`/admin/empresas/${i.companyId}?pestana=usuarios`} className={COMPANY_LINK}>
      {companyNames[i.companyId] ?? `Empresa ${i.companyId}`}
    </Link>
  );
  const filterName = INVITATION_FILTERS.find((f) => f.id === filter)?.label.toLowerCase();

  return (
    <Screen title="Invitaciones" subtitle="Los enlaces con los que cada cliente crea su cuenta. Las pendientes se pueden revocar." withoutBottomNav>
      <section className="col-span-12 rounded-2xl border border-line bg-surface px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-5 dark:border-ink dark:bg-surface/3">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <LinkTabs
            scrollable
            label="Filtrar por estado"
            value={filter}
            options={INVITATION_FILTERS.map((f) => ({ id: f.id, label: f.label, href: f.id === 'todas' ? '/admin/invitaciones' : `/admin/invitaciones?estado=${f.id}` }))}
          />
          {!error && (
            <p className="shrink-0 text-sm text-steel dark:text-haze lg:text-sm">
              {total} {total === 1 ? 'invitación' : 'invitaciones'}
            </p>
          )}
        </div>

        {error ? (
          <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-mist px-3.5 py-3 text-sm text-charcoal dark:bg-surface/3 dark:text-haze lg:text-sm">
            <IconAlert className="mt-px size-5 shrink-0" />
            No pudimos cargar las invitaciones. Vuelve a intentar en unos minutos.
          </p>
        ) : items.length === 0 ? (
          <EmptyState>{filter === 'todas' ? 'Todavía no hay invitaciones. Créalas desde la pestaña Usuarios de cada empresa.' : `No hay invitaciones ${filterName}.`}</EmptyState>
        ) : (
          <>
            <ul className="divide-y divide-cloud border-t border-cloud md:hidden dark:divide-ink dark:border-ink">
              {items.map((i) => (
                <li key={i.id} className="flex items-start justify-between gap-3 py-4">
                  <div className="min-w-0 text-sm lg:text-sm">
                    <p className="truncate">{company(i)}</p>
                    <p className="mt-0.5 truncate text-charcoal dark:text-line-strong">{i.recipientNote ?? 'Sin nota'}</p>
                    <p className="mt-0.5 text-xs text-steel dark:text-haze lg:text-xs">
                      Creada {describeWhen(i.createdAt)} por {i.createdBy.name}
                      {i.status === 'pending' && ` · vence ${describeWhen(i.expiresAt)}`}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <InvitationStatusBadge status={i.status} />
                    {i.status === 'pending' && <RevokeInvitation onRevoke={() => revoke(i.id)} />}
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden md:block">
              <Table columns={[{ title: 'Empresa' }, { title: 'Para quién' }, { title: 'Estado' }, { title: 'Creada' }, { title: 'Vence' }, { title: 'Acciones', align: 'end' }]} minWidth="min-w-180">
                {items.map((i) => (
                  <tr key={i.id}>
                    <td className={CELL}>{company(i)}</td>
                    <td className={cn(CELL, 'max-w-56 truncate')}>{i.recipientNote ?? 'Sin nota'}</td>
                    <td className={CELL}>
                      <InvitationStatusBadge status={i.status} />
                    </td>
                    <td className={CELL}>
                      {describeWhen(i.createdAt)}, por {i.createdBy.name.split(' ')[0]}
                    </td>
                    <td className={CELL}>{i.status === 'pending' ? describeWhen(i.expiresAt) : '—'}</td>
                    <td className={cn(CELL, 'text-end')}>{i.status === 'pending' ? <RevokeInvitation onRevoke={() => revoke(i.id)} /> : null}</td>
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
