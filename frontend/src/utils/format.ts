// Formato de las cifras del panel, en español de México.

const integer = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatInteger = (n: number): string => integer.format(n);

/** 0.58 → "58%". */
export const formatRate = (n: number): string => `${Math.round(n * 100)}%`;

/** 14.23 → "14.2". */
export const formatDecimal = (n: number): string => decimal.format(n);

/** 0.032 → "3.2%": para tasas pequeñas, con un decimal. */
export const formatRateDecimal = (n: number): string => `${decimal.format(n * 100)}%`;

/** 72 → "1 min 12 s". */
export const formatDuration = (seconds: number): string => {
  const s = Math.round(seconds);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return rest ? `${m} min ${rest} s` : `${m} min`;
};

/** Parte de un total, en porcentaje entero. */
export const percentage = (part: number, total: number): string => (total ? `${Math.round((part / total) * 100)}%` : '0%');

export type TChange = {
  direction: 'up' | 'down' | 'same';
  /** Texto listo para mostrar: "12%" o "3 puntos". */
  text: string;
};

/**
 * Cambio contra el periodo anterior. Las cantidades se comparan en porcentaje;
 * las tasas (de 0 a 1) en puntos, porque "58% contra 61%" se entiende mejor como 3 puntos.
 * Devuelve null si no hay con qué comparar.
 */
export const calculateChange = (value: number, previous: number | null, kind: 'amount' | 'rate' = 'amount'): TChange | null => {
  if (previous === null) return null;
  if (kind === 'rate') {
    const points = Math.round((value - previous) * 100);
    if (points === 0) return { direction: 'same', text: '0 puntos' };
    const n = Math.abs(points);
    return { direction: points > 0 ? 'up' : 'down', text: `${n} ${n === 1 ? 'punto' : 'puntos'}` };
  }
  if (previous === 0) return null;
  const pct = Math.round(((value - previous) / previous) * 100);
  if (pct === 0) return { direction: 'same', text: '0%' };
  return { direction: pct > 0 ? 'up' : 'down', text: `${Math.abs(pct)}%` };
};

/** Cambio de posición en Google: bajar de número es subir en los resultados. */
export const positionChange = (current: number, previous: number | null): TChange | null => {
  if (previous === null) return null;
  const d = Math.round((previous - current) * 10) / 10;
  if (d === 0) return { direction: 'same', text: '0' };
  return { direction: d > 0 ? 'up' : 'down', text: `${formatDecimal(Math.abs(d))} ${Math.abs(d) === 1 ? 'lugar' : 'lugares'}` };
};
