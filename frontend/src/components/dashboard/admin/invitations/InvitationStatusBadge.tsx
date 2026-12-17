import type { TInvitationStatus } from '@/types/admin';
import { INVITATION_STATUS } from '@/utils/data/admin/invitations';
import { Badge } from '@/components/dashboard/ui/Badge';

/** Pendiente (ámbar), usada (verde), revocada o vencida (gris). */
export const InvitationStatusBadge = ({ status }: { status: TInvitationStatus }) => <Badge tone={INVITATION_STATUS[status].tone}>{INVITATION_STATUS[status].text}</Badge>;
