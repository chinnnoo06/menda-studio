import { IconInfo } from '@/components/dashboard/icons/icons';
import { Notice } from './Notice';

/** Search Console entrega los datos con 2 o 3 días de retraso. */
export const GoogleDelayNotice = ({ className }: { className?: string }) => (
  <Notice icon={<IconInfo />} className={className}>
    Google entrega estos datos con 2 o 3 días de retraso.
  </Notice>
);
