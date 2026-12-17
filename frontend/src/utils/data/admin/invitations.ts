// Invitaciones de ejemplo (GET /admin/invitations: todas las empresas, con filtro por estado)
// y la respuesta al crear una (POST /admin/invitations).

import type { TCreateInvitationResponse, TInvitation, TInvitationStatus, TInvitationsResponse } from '@/types/admin';
import { readOption } from '../access/readExample';

const BY = { name: 'Alejandro Menchaca' };

export const INVITATIONS: TInvitation[] = [
  { id: 35, companyId: 4, recipientNote: 'Lic. Ibarra', status: 'expired', expiresAt: '2026-12-13T18:00:00.000Z', createdAt: '2026-12-10T18:00:00.000Z', createdBy: BY },
  { id: 32, companyId: 3, recipientNote: 'Don Javier Ruelas', status: 'pending', expiresAt: '2026-12-17T18:00:00.000Z', createdAt: '2026-12-14T18:00:00.000Z', createdBy: BY },
  { id: 33, companyId: 3, recipientNote: 'Javier Ruelas (correo equivocado)', status: 'revoked', expiresAt: '2026-12-12T18:00:00.000Z', createdAt: '2026-12-09T18:00:00.000Z', createdBy: BY },
  { id: 31, companyId: 1, recipientNote: 'Laura Garza, dirección', status: 'used', expiresAt: '2026-10-06T17:00:00.000Z', createdAt: '2026-10-03T17:00:00.000Z', createdBy: BY },
  { id: 34, companyId: 5, recipientNote: 'Marta Solís', status: 'used', expiresAt: '2026-09-18T17:00:00.000Z', createdAt: '2026-09-15T17:00:00.000Z', createdBy: BY },
];

export const INVITATION_STATUS: Record<TInvitationStatus, { text: string; tone: 'gray' | 'green' | 'amber' }> = {
  pending: { text: 'Pendiente', tone: 'amber' },
  used: { text: 'Usada', tone: 'green' },
  revoked: { text: 'Revocada', tone: 'gray' },
  expired: { text: 'Vencida', tone: 'gray' },
};

/** Filtro de la lista (?estado=), que la API recibe como ?status=. */
export const INVITATION_FILTERS = [
  { id: 'todas', label: 'Todas', status: null },
  { id: 'pendientes', label: 'Pendientes', status: 'pending' },
  { id: 'usadas', label: 'Usadas', status: 'used' },
  { id: 'revocadas', label: 'Revocadas', status: 'revoked' },
  { id: 'vencidas', label: 'Vencidas', status: 'expired' },
] as const;
export type TInvitationFilter = (typeof INVITATION_FILTERS)[number]['id'];

export const readInvitationFilter = (value: string | null): TInvitationFilter =>
  readOption(
    INVITATION_FILTERS.map((f) => f.id),
    value,
  ) ?? 'todas';

const INVITATIONS_EXAMPLES = ['sin-invitaciones', 'error'] as const;
export type TInvitationsExample = (typeof INVITATIONS_EXAMPLES)[number];

export const readInvitationsExample = (value: string | null) => readOption(INVITATIONS_EXAMPLES, value);

export const getInvitations = (filter: TInvitationFilter, example: TInvitationsExample | null): TInvitationsResponse => {
  const status = INVITATION_FILTERS.find((f) => f.id === filter)?.status ?? null;
  const items = example === 'sin-invitaciones' ? [] : INVITATIONS.filter((i) => !status || i.status === status);
  return { items, hasMore: false, nextCursor: null, totalCount: items.length };
};

export const INVITATION_CREATED: TCreateInvitationResponse = { status: 'success', message: 'Invitación creada', token: 'f3a9c1e07b5d4a2c8e6f9b0d1a7c3e52' };

/** Fecha en que vence una invitación creada "ahora" (72 h). */
export const NEW_INVITATION_EXPIRES = '2026-12-18T17:00:00.000Z';
