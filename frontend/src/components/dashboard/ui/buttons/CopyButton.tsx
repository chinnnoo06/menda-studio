import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import { IconCheck } from '@/components/dashboard/icons/icons';
import type { TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_ICON, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TCopyButtonProps = {
  text: string;
  label?: string;
  width?: TButtonWidth;
  className?: string;
};

/** Botón secundario que copia un texto y avisa durante unos segundos. */
export const CopyButton = ({ text, label = 'Copiar', width = 'fit', className }: TCopyButtonProps) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        } catch {
          // Sin permiso para el portapapeles: el texto queda visible para copiarlo a mano.
        }
      }}
      className={cn(BUTTON_BASE, BUTTON_WIDTH[width], BUTTON_VARIANT.secondary, 'shrink-0 px-3 py-2', className)}
    >
      {copied ? <IconCheck className={BUTTON_ICON} /> : null}
      <span aria-live="polite">{copied ? 'Copiado' : label}</span>
    </button>
  );
};
