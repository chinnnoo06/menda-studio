import type { TSourceStatus } from '@/types/analytics';
import { IconAlert, IconCheck, IconDisconnected, type TIcon } from '@/components/dashboard/icons/icons';
import { Badge, type TBadgeTone } from '@/components/dashboard/ui/Badge';

const SOURCE: Record<TSourceStatus, { text: string; tone: TBadgeTone; Icon: TIcon }> = {
  ok: { text: 'Conectada', tone: 'green', Icon: IconCheck },
  error: { text: 'Con problemas', tone: 'amber', Icon: IconAlert },
  off: { text: 'Sin conectar', tone: 'gray', Icon: IconDisconnected },
};

/** Estado de una fuente de datos, con su icono. */
export const SourceBadge = ({ status }: { status: TSourceStatus }) => {
  const { text, tone, Icon } = SOURCE[status];
  return (
    <Badge tone={tone}>
      <Icon className="size-3.5" />
      {text}
    </Badge>
  );
};
