import { Badge } from '@/components/dashboard/ui/Badge';

/** Activa (verde) o suspendida (gris). */
export const CompanyStatusBadge = ({ suspended }: { suspended: boolean }) => <Badge tone={suspended ? 'gray' : 'green'}>{suspended ? 'Suspendida' : 'Activa'}</Badge>;
