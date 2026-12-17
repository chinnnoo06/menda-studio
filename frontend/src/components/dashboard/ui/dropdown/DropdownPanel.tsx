import { useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode, type RefObject } from 'react';
import { cn } from '@/utils/cn';

type TPlacement = 'bottom-end' | 'bottom-start' | 'left-start';

type TDropdownPanelProps = {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  placement?: TPlacement;
  offset?: number;
  zIndex?: number;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

/** Panel flotante de un menú desplegable, colocado junto a su botón y dentro de la ventana. */
export const DropdownPanel = ({ open, anchorRef, placement = 'bottom-end', offset = 8, zIndex = 999, className, children, ...rest }: TDropdownPanelProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; origin: string } | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const a = anchorRef.current?.getBoundingClientRect();
      const el = ref.current;
      if (!a || !el) return;
      const w = el.offsetWidth;
      const vw = window.innerWidth;
      let top: number, left: number, origin: string;
      if (placement === 'left-start') {
        top = a.top;
        left = a.left - w - offset;
        origin = 'right top';
        if (left < 0) {
          left = a.right + offset; // se voltea a la derecha
          origin = 'left top';
        }
      } else {
        top = a.bottom + offset;
        left = placement === 'bottom-start' ? a.left : a.right - w;
        origin = placement === 'bottom-start' ? 'left top' : 'right top';
        if (placement === 'bottom-end' && left < 0) {
          left = a.left; // se alinea a la izquierda
          origin = 'left top';
        }
        // Sin lugar abajo pero sí arriba: se abre hacia arriba.
        const h = el.offsetHeight;
        if (top + h > window.innerHeight && a.top - offset - h >= 0) {
          top = a.top - offset - h;
          origin = origin.replace('top', 'bottom');
        }
      }
      left = Math.min(Math.max(8, left), vw - w - 8); // siempre a 8 px del borde de la ventana
      setPos({ top, left, origin });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, anchorRef, placement, offset]);

  if (!open) return null;
  return (
    <div
      ref={ref}
      className={cn(className, 'animate-in fade-in-0 zoom-in-95 duration-100')}
      style={{
        top: pos?.top ?? 0,
        left: pos?.left ?? 0,
        visibility: pos ? 'visible' : 'hidden',
        zIndex,
        transformOrigin: pos?.origin ?? 'right top',
      }}
      {...rest}
    >
      {children}
    </div>
  );
};
