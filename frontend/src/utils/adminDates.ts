// Fechas del admin en palabras ("hoy a las 10:20", "el 11 de dic."), en la hora de México.
// En fase de diseño "hoy" es fijo, igual que en el panel, para que los datos de ejemplo no envejezcan.

const TIME_ZONE = 'America/Mexico_City';
export const TODAY = '2026-12-15';

const day = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TIME_ZONE });
const time = (d: Date) => d.toLocaleTimeString('es-MX', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit' });

export const describeWhen = (iso: string): string => {
  const d = new Date(iso);
  if (day(d) === TODAY) return `hoy a las ${time(d)}`;
  const yesterday = new Date(`${TODAY}T12:00:00-06:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  if (day(d) === day(yesterday)) return `ayer a las ${time(d)}`;
  return `el ${d.toLocaleDateString('es-MX', { timeZone: TIME_ZONE, day: 'numeric', month: 'short' })}`;
};

/** "2026-11-15" → "15 nov". */
export const shortDate = (date: string): string =>
  new Date(`${date}T12:00:00-06:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', timeZone: TIME_ZONE });
