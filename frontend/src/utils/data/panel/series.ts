// Ayudas para armar datos de ejemplo en el tiempo (fase de diseño). Deterministas: misma salida siempre.

import type { TPeriod } from '@/utils/period';

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const SHORT_MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

/** "Hoy" de los datos de ejemplo: martes 15 de diciembre de 2026. */
const TODAY = new Date(2026, 11, 15);

const lastDays = (n: number): string[] =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date(TODAY);
    d.setDate(TODAY.getDate() - (n - 1 - i));
    return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  });

/** Etiquetas del eje del tiempo de cada periodo. */
export const timeLabels = (period: TPeriod): string[] => {
  switch (period) {
    case 'hoy':
      return ['0 a 6 h', '6 a 9 h', '9 a 12 h', '12 a 15 h', '15 a 18 h'];
    case 'mes':
      return lastDays(TODAY.getDate());
    case '7dias':
      return lastDays(7);
    case '30dias':
      return lastDays(30);
    case '6meses':
      return SHORT_MONTHS.slice(6);
    case '12meses':
      return SHORT_MONTHS;
    case 'todo':
      return ['2024', '2025', '2026'].flatMap((y) => ['T1', 'T2', 'T3', 'T4'].map((q) => `${q} ${y}`));
  }
};

/** Generador pseudoaleatorio con semilla (mulberry32). */
export const seededRandom = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Reparte un total entero en n tramos con algo de variación; la suma es exacta. */
export const distribute = (total: number, n: number, seed: number, trend = 0.4): number[] => {
  if (n === 0) return [];
  const r = seededRandom(seed);
  const weights = Array.from({ length: n }, (_, i) => 1 + trend * (i / Math.max(n - 1, 1)) + 0.35 * Math.sin(i * 1.7 + seed) + 0.25 * r());
  const sum = weights.reduce((a, b) => a + b, 0);
  const exact = weights.map((w) => (w / sum) * total);
  const values = exact.map(Math.floor);
  // El resto va a los tramos con mayor parte decimal, para que quede repartido y no todo al final.
  const rest = total - values.reduce((a, b) => a + b, 0);
  exact
    .map((e, i) => ({ i, f: e - Math.floor(e) }))
    .sort((a, b) => b.f - a.f)
    .slice(0, rest)
    .forEach(({ i }) => values[i]++);
  return values;
};

/** Valores alrededor de una base (para tasas y promedios). */
export const around = (base: number, n: number, seed: number, variation: number): number[] => {
  const r = seededRandom(seed);
  return Array.from({ length: n }, (_, i) => base + variation * (Math.sin(i * 1.3 + seed) * 0.6 + (r() - 0.5) * 0.8));
};
