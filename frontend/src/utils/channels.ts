import type { TChannel } from '@/types/analytics';

/** Cómo se llama en pantalla cada camino por el que llega la gente. */
export const CHANNEL_NAME: Record<TChannel, string> = {
  google: 'Google',
  directo: 'Directo',
  redes: 'Redes sociales',
  'otros-sitios': 'Otros sitios',
  anuncios: 'Anuncios',
};

export const CHANNEL_DETAIL: Record<TChannel, string> = {
  google: 'te buscaron',
  directo: 'escribieron tu dirección',
  redes: 'Facebook, Instagram…',
  'otros-sitios': 'un enlace en otra página',
  anuncios: 'anuncios pagados',
};
