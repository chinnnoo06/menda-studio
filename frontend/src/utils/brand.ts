// Aplica los colores de la empresa como variables CSS (--brand-*). Los que vienen en null
// se quedan con los de Menda, definidos en index.css.

import type { CSSProperties } from 'react';
import type { TBrandColors } from '@/types/analytics';

const luminance = (hex: string): number | null => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};

/** Contraste WCAG contra el blanco. */
const contrastWithWhite = (hex: string): number | null => {
  const l = luminance(hex);
  return l === null ? null : 1.05 / (l + 0.05);
};

export const brandVariables = (brand: TBrandColors): CSSProperties => {
  const vars: Record<string, string> = {};
  if (brand.primaryColor) {
    vars['--brand-primary'] = brand.primaryColor;
    // Si el color principal no se lee bien con texto blanco, el texto va en Tinta.
    const c = contrastWithWhite(brand.primaryColor);
    if (c !== null && c < 4.5) vars['--brand-primary-contrast'] = 'var(--color-ink)';
  }
  if (brand.secondaryColor) vars['--brand-secondary'] = brand.secondaryColor;
  if (brand.accentColor) {
    vars['--brand-accent'] = brand.accentColor;
    // Texto del botón principal: blanco si se lee bien sobre el acento; si no, Tinta.
    const c = contrastWithWhite(brand.accentColor);
    if (c !== null && c >= 4.5) vars['--brand-accent-contrast'] = 'var(--color-surface)';
  }
  return vars as CSSProperties;
};
