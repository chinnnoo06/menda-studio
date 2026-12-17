import { cn } from '@/utils/cn';
import lockupColor from '@/assets/media/brand/menda-lockup-color.png';
import lockupDark from '@/assets/media/brand/menda-lockup-oscuro.png';

/** Logo de Menda: el de color sobre fondo claro y el de fondo oscuro en modo oscuro. */
export const MendaLogo = ({ className }: { className?: string }) => (
  <span className={cn('block', className)}>
    <img src={lockupColor} alt="Menda Studio" width={616} height={160} className="h-full w-auto dark:hidden" />
    <img src={lockupDark} alt="Menda Studio" width={616} height={160} className="hidden h-full w-auto dark:block" />
  </span>
);
