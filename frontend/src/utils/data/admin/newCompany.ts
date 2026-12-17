// Opciones y respuestas de ejemplo del alta de empresa (POST /admin/companies).

import type { TPlan } from '@/types/admin';
import type { TErrorResponse, TOkResponse } from '@/types/auth';
import { readOption } from '../access/readExample';

/** Company.plan. En la fase 1 todavía no cambia nada en pantalla. */
export const PLANS: { id: TPlan; label: string; detail: string }[] = [
  { id: 'panel', label: 'Panel', detail: 'Solo el panel con sus cifras.' },
  { id: 'reading', label: 'Panel + lectura', detail: 'Menda lee las cifras y manda recomendaciones.' },
  { id: 'reading_fix', label: 'Panel + lectura + ajustes', detail: 'Menda también aplica los ajustes en el sitio.' },
];

/**
 * Colores de Menda con los que arranca el selector, los mismos de --brand-* en index.css.
 * Si el admin no los cambia, se mandan en null y el backend pone sus valores por defecto.
 */
export const MENDA_COLORS = { primaryColor: '#13232F', secondaryColor: '#44606F', accentColor: '#E2673B' } as const;

/** La API solo responde el mensaje (sin el id de la empresa): al crearla se regresa a la lista. */
export const COMPANY_CREATED: TOkResponse = { status: 'success', message: 'Empresa creada' };

export const DOMAIN_IN_USE: TErrorResponse = { status: 'error', message: 'Ya existe una empresa con ese dominio' };

export const CREATE_ERROR: TErrorResponse = { status: 'error', message: 'No pudimos crear la empresa' };

const NEW_COMPANY_EXAMPLES = ['dominio-en-uso', 'error'] as const;
export type TNewCompanyExample = (typeof NEW_COMPANY_EXAMPLES)[number];

export const readNewCompanyExample = (value: string | null) => readOption(NEW_COMPANY_EXAMPLES, value);
