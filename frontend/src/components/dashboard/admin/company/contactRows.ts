import type { TConversion } from '@/types/admin';

/** Una fila mientras se edita; las nuevas tienen id negativo hasta guardarse. */
export type TContactRow = TConversion & { isNew?: boolean };

const EVENT = /^[a-z][a-z0-9_]{0,39}$/;

export const contactErrors = (row: TContactRow, rows: TContactRow[]) => ({
  channel: rows.some((o) => o !== row && o.channel === row.channel) ? 'Ese canal ya está en otra fila.' : undefined,
  label: row.label.trim() ? undefined : 'Escribe cómo lo verá el cliente.',
  rule: EVENT.test(row.rule.trim()) ? undefined : 'Usa el nombre del evento en minúsculas, por ejemplo contacto_whatsapp.',
});

export type TContactErrors = ReturnType<typeof contactErrors>;
