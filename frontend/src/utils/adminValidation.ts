// Reglas de los formularios del admin. En la fase de diseño solo muestran los mensajes de ejemplo.

/** Deja el dominio como lo guarda el backend: sin https://, sin www., sin ruta y en minúsculas. */
export const normalizeDomain = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[/?#].*$/, '');

const DOMAIN = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.[a-z0-9-]{1,63})*\.[a-z]{2,}$/;

export const domainError = (value: string): string | undefined => {
  const d = normalizeDomain(value);
  if (!d) return 'Escribe el dominio del sitio.';
  if (!DOMAIN.test(d)) return 'Revisa el dominio: debe verse como empresa.com.mx.';
  return undefined;
};

export const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export const colorError = (value: string): string | undefined =>
  HEX_COLOR.test(value.trim()) ? undefined : 'Usa un color de 6 dígitos con #, por ejemplo #13232F.';

/** Formatos que el backend convierte a WebP. */
export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

/** Lleva el foco al primer campo con error del formulario. */
export const focusFirstError = () =>
  window.requestAnimationFrame(() => (document.querySelector('form [aria-invalid="true"]') as HTMLElement | null)?.focus());
