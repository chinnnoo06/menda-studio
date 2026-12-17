import { useEffect, useRef, useState } from 'react';
import { useDashboardTheme } from '@/components/dashboard/layout/dashboardTheme';

/**
 * Las gráficas (ApexCharts) necesitan colores concretos, no variables CSS.
 * Este hook lee los tokens tal como quedan resueltos dentro del panel (con la marca de la empresa)
 * y los convierte a rgb. Así ningún componente lleva un color escrito a mano.
 */
export type TChartColors = {
  series: string;
  softSeries: string;
  accent: string;
  grid: string;
  text: string;
  background: string;
  /** Cuatro tonos para series que se apilan (canales de contacto). */
  scale: string[];
};

// En modo claro, las gráficas van en tonos del color principal (Tinta, o el de la empresa):
// la serie fuerte en el color tal cual y las demás, mezcladas con blanco.
const shade = (percent: number) => `color-mix(in oklab, var(--brand-primary) ${percent}%, white)`;

const LIGHT: TChartColors = {
  series: 'var(--brand-primary)',
  softSeries: shade(28),
  accent: 'var(--brand-accent)',
  grid: 'var(--color-cloud)',
  text: 'var(--color-steel)',
  background: 'var(--color-surface)',
  scale: ['var(--brand-primary)', shade(68), shade(42), shade(20)],
};

const DARK: TChartColors = {
  series: 'var(--color-line)',
  softSeries: 'var(--color-steel-dark)',
  accent: 'var(--brand-accent)',
  grid: 'var(--color-ink)',
  text: 'var(--color-haze)',
  background: 'var(--color-night)',
  scale: ['var(--color-line)', 'var(--color-haze)', 'var(--color-steel-dark)', 'var(--color-charcoal)'],
};

const toRgb = (css: string, ctx: CanvasRenderingContext2D): string => {
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgb(${r}, ${g}, ${b})`;
};

export const useChartColors = () => {
  const { darkMode } = useDashboardTheme();
  const probe = useRef<HTMLSpanElement>(null);
  const [colors, setColors] = useState<TChartColors | null>(null);

  useEffect(() => {
    const el = probe.current;
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!el || !ctx) return;
    const tokens = darkMode ? DARK : LIGHT;
    const read = (v: string) => {
      el.style.color = v;
      return toRgb(getComputedStyle(el).color, ctx);
    };
    const { scale, ...single } = tokens;
    setColors({ ...(Object.fromEntries(Object.entries(single).map(([k, v]) => [k, read(v)])) as Omit<TChartColors, 'scale'>), scale: scale.map(read) });
  }, [darkMode]);

  return { colors, probe };
};
