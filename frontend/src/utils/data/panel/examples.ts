// Estados de ejemplo para revisar el diseño de los avisos (?ejemplo= en la URL):
// sin-conectar (la fuente de la pantalla sin conectar), error (la fuente falló) y sin-datos.
// ?ejemplo=cargando muestra los esqueletos de carga de cualquier pantalla.

import type { TSourceStatus } from '@/types/analytics';

export const EXAMPLES = ['sin-conectar', 'error', 'sin-datos'] as const;
export type TExample = (typeof EXAMPLES)[number];

export const LOADING_EXAMPLE = 'cargando';

export const readExample = (value: string | null | undefined): TExample | null =>
  (EXAMPLES as readonly string[]).includes(value ?? '') ? (value as TExample) : null;

/** Estado de la fuente principal de una pantalla según el ejemplo pedido. */
export const exampleSourceStatus = (example: TExample | null): TSourceStatus =>
  example === 'sin-conectar' ? 'off' : example === 'error' ? 'error' : 'ok';
