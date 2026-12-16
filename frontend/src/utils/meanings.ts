// "Qué significa" de cada cifra (tabla de la sección 2 de la especificación).
// Se muestra siempre debajo de la cifra, nunca en un tooltip.

export const MEANING = {
  impressions: 'Cuántas veces apareció tu sitio en los resultados de Google.',
  clicks: 'Cuántas veces alguien te vio en Google y entró a tu sitio.',
  ctr: 'Si es bajo, tu título en Google no convence: te ven pero no te eligen.',
  position: 'En qué lugar apareces, en promedio. Del 1 al 10 es la primera página.',
  searches: 'Lo que la gente escribió en Google antes de llegar a ti.',
  visits: 'Cuántas veces entraron a tu sitio. Una persona puede entrar varias veces.',
  people: 'Cuántas personas distintas entraron.',
  origin: 'Qué camino usaron para llegar: Google, tu dirección directa, redes o un enlace en otro sitio.',
  engagement: 'De cada 100 visitas, cuántas sí se quedaron a ver: más de 10 segundos, más de una página o un contacto.',
  time: 'Cuánto tiempo, en promedio, estuvieron viendo tu sitio de verdad, no solo con la pestaña abierta.',
  contacts: 'Cuántas veces alguien te escribió o te llamó desde tu sitio. Es lo que tu sitio tiene que conseguir.',
  conversion: 'Qué tan bien convierte tu sitio a quien llega en alguien que te contacta.',
  funnel: 'En qué paso se va la gente. Si muchos ven productos y pocos contactan, el problema está en cómo pides el contacto.',
  // Blog: no están en la tabla de la especificación; siguen sus mismas reglas de lenguaje.
  blogViews: 'Cuántas veces abrieron un artículo de tu blog.',
  readers: 'Cuántas personas distintas leyeron al menos un artículo.',
} as const;
