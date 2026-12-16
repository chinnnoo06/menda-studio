# Menda Panel — Frontend (React + Vite)

> Contexto del producto y reglas de diseño para trabajar en el frontend. El backend (Express) está en `../backend` y no se toca desde aquí; su `CLAUDE.md` tiene las rutas de la API y las decisiones del producto.
>
> Este proyecto contiene **todo** el frontend: la landing pública de Menda Studio y los paneles (cliente y admin), en una sola app. React Router separa la landing (`/` y páginas públicas) de los paneles (`/panel/...` y `/admin/...`).
>
> Referencia: `../panel-menda-diseno` es el primer diseño del panel (hecho en Next.js por Alejandro). Sirve como referencia de pantallas, rutas, textos y datos de ejemplo; el código no se copia tal cual: se rehace con las reglas de este archivo.

## Fase actual: solo diseño

En esta fase **solo se hace diseño**: maquetar la landing y el dashboard con componentes reutilizables.

- **No** se programa lógica: nada de `fetch`, servicios, estado global, esquemas de validación ni llamadas a la API. Eso lo conecta después otra persona.
- Las pantallas usan **datos de ejemplo** escritos a mano (constantes en `src/utils/data/`), con forma realista (nombres, cifras, fechas en español de México) y con la misma forma que devolverá la API.
- Los formularios se maquetan (inputs, errores de ejemplo, estados deshabilitados), sin lógica de envío.
- Se pueden usar diseños de dashboards existentes como referencia de **estructura**, pero el resultado siempre sigue las reglas y los colores de este archivo.

## Qué es Menda Panel

Menda Studio es un estudio de dos personas en Guadalajara (Alejandro y Francisco) que construye sitios web a medida para negocios y les instala la medición que dice cuántos contactos les trajo el sitio. Lo que vende es **visitas → contactos**.

**El panel** es una sola app para todas las empresas clientes. Cada empresa entra con su cuenta y ve solo sus datos, **con su logo y sus colores**: si la encuentran en Google, quién llega, si le interesa y si la contactan. Primer cliente: **dilae.com.mx**.

- Está hecho para el **dueño del negocio**, no para gente de marketing: una persona de 50 años que nunca abrió Google Analytics debe entender cómo le va a su sitio.
- **Cada cifra lleva su línea de "qué significa"**, siempre visible (no en un tooltip). Esos textos son fijos y viven en el frontend.
- Cada cifra principal se compara contra el periodo anterior ("▲ 12% contra los 30 días anteriores"). Si mejora se marca como bueno; si baja, en neutro, nunca en rojo alarmante.
- De tú y sin jerga: "tu sitio", "te encontraron", "te contactaron". "CTR" se muestra como "De cada 100 que te vieron, entraron".
- **Nunca promete:** nada de resultados de SEO a 30 días, ventas, clientes ganados ni porcentajes de crecimiento. Nada sobre lo que pasa después del contacto.
- Toda la interfaz en **español de México**.
- No hay registro público ni pagos en línea: Menda da de alta cada empresa y el cliente crea su cuenta con un enlace de invitación.

### Dos tipos de usuario (dos paneles distintos)

1. **Cliente (`Owner`, el dueño de la empresa):** panel de escritorio primero, también usable en celular (menú lateral en escritorio, navegación inferior en celular). Por ahora una cuenta por empresa.
2. **Administrador (equipo de Menda):** panel interno para dar de alta y configurar empresas, invitar a su dueño y ver el panel de cualquier empresa como la ve el cliente. **Solo el admin edita los datos de una empresa**; el cliente no tiene pantalla para editarla.

### Pantallas

Las rutas van en español. Las que llevan `?token=` se abren desde un correo: cada una necesita su estado de **enlace vencido o ya usado**.

**Landing (pública):** la página de Menda Studio. Como vive en la SPA, cuida el SEO básico: un solo `h1` por página, textos reales (no en imágenes), `alt` descriptivos. Sus secciones se definen aparte. Footer con aviso de privacidad y términos.

**Acceso (sin sesión):**
- `/iniciar-sesion`: correo y contraseña, con el logo de Menda (todavía no se sabe de qué empresa es). Estados: credenciales incorrectas, cuenta desactivada.
- `/activar-cuenta?token=`: registro por invitación. Ya muestra el logo y los colores de la empresa ("Te damos la bienvenida al panel de DILAE"). Pide nombre, correo, contraseña y la aceptación de los términos y el aviso de privacidad.
- `/verificar-correo?token=` (con opción de reenviar el enlace), `/olvide-mi-contrasena`, `/restablecer-contrasena?token=`, `/confirmar-correo?token=` (cambio de correo).
- Admin, sin enlace visible desde el login del cliente: `/admin/iniciar-sesion`, `/admin/olvide-mi-contrasena`, `/admin/restablecer-contrasena?token=`, `/admin/confirmar-correo?token=`.

**Estados de la cuenta y la empresa (pantallas completas o avisos):** empresa suspendida (`/empresa-en-pausa`, con contacto a Menda), aceptar una versión nueva de los términos o del aviso de privacidad (`/aceptar-terminos`, no deja usar el panel hasta aceptar) y aviso de correo sin confirmar dentro del panel.

**Cliente (`/panel`):** header con el logo y el nombre de la empresa, selector de periodo y menú de la cuenta. El periodo va en la URL (`?periodo=hoy`, `mes`, `7dias`, `30dias` por defecto, `6meses`, `12meses`, `todo`); la API los recibe en inglés (`today`, `month`, `7days`, `30days`, `6months`, `12months`, `all`) y el frontend los traduce. Al cambiar de pantalla se conserva el periodo.
- `/panel/resumen`: las 4 preguntas, una tarjeta por pregunta con su cifra, su comparación y su "qué significa". Arriba, los **contactos** (la única cifra con el color de acento). Abajo, "En vivo: 3 personas en tu sitio ahora".
- `/panel/google`: ¿te encuentran en Google? Impresiones, clics, "de cada 100 que te vieron, entraron" y posición media en el tiempo; búsquedas (todas, las que suben, las que bajan) y páginas que más entran desde Google.
- `/panel/visitas`: ¿quién llega y le interesa? Visitas y personas, de dónde llegan, ciudad, dispositivo, tasa y tiempo de interacción, páginas más vistas.
- `/panel/contactos`: ¿te contactan? Contactos por canal en el tiempo, "de cada 100 visitas, te contactaron" y el embudo (visitaron → vieron productos o servicios → te contactaron).
- `/panel/blog`: solo si la empresa tiene blog.
- `/panel/conexiones`: solo lectura, el estado de cada fuente (Google Analytics, Search Console, PostHog).
- `/panel/perfil`: nombre, foto, correo (cambio con confirmación) y contraseña.
- Avisos dentro de las pantallas (no son rutas): fuente sin conectar (en gris, nunca un 0 como si fuera dato real), fuente con error (el resto de la pantalla sigue funcionando), Search Console con 2 o 3 días de retraso y "No hubo actividad en este periodo". Cargando: esqueletos con la forma de cada tarjeta.

**Administrador (`/admin`):**
- `/admin/empresas`: lista con logo, nombre, dominio, estado (activa o suspendida), estado de cada fuente y el dueño (nombre, correo, si ya verificó su correo y su último acceso); filtro por estado.
- `/admin/empresas/nueva`: alta de empresa con sus datos, logos (claro y oscuro), colores y vista previa en vivo. Al guardar regresa a la lista (la API no devuelve el id de la empresa creada).
- `/admin/empresas/:companyId`: configuración en pestañas: datos y marca (todos los datos de la empresa se editan aquí; suspender o reactivar), fuentes ("Probar conexión"), contactos ("Ver conteo de los últimos 30 días"), secciones del sitio y usuarios (el dueño de la empresa; invitarlo genera el enlace para copiar).
- `/admin/invitaciones`: lista de todas las invitaciones (no se filtran por empresa), con su estado (pendiente, usada, revocada, vencida); revocar las pendientes.
- `/admin/empresas/:companyId/panel/<pantalla>`: "ver como cliente", las mismas pantallas del panel del cliente (resumen, google, visitas, contactos, blog) de esa empresa, con una franja "Estás viendo el panel de DILAE como admin".
- `/admin/mi-cuenta`: cambiar correo y contraseña.

**Generales:** página 404. Si alguien abre un panel con la sesión del otro tipo de cuenta (un cliente en `/admin`), va al login que corresponde.

## Stack

- React 19 + Vite + TypeScript, pnpm.
- Tailwind CSS v4 (configurado en `src/index.css` con `@theme`; no hay `tailwind.config`).
- React Router (`react-router`): para enlaces usar `Link` de `react-router`, **nunca** `next/link` ni nada de Next.js (no usar `'use client'`).
- Iconos: `react-icons`.
- Animaciones: `framer-motion` (solo landing).
- Gráficas del panel: `apexcharts` + `react-apexcharts` (se cargan con `React.lazy`, en `components/dashboard/charts/`).
- Clases: `clsx` + `tailwind-merge`, a través de `cn()` en `src/utils/cn.ts`, para unir clases cuando un componente recibe `className`.
- Formularios: `@tailwindcss/forms` (reinicio de estilos de inputs, checkbox y select, dado de alta en `index.css`).
- Alias `@/` = `src/`.
- **Se pueden ajustar y agregar librerías** cuando el diseño lo necesite (p. ej. una de gráficas para las series en el tiempo, barras y radiales del panel; el diseño de referencia usa ApexCharts). Se instalan con pnpm y se anotan en esta lista. Las reglas de este archivo (colores, tipografía, espaciados, estructura) siguen aplicando a lo que se haga con ellas.

## Estructura de carpetas

```
src/
├── assets/
│   ├── fonts/            fuentes locales (.woff2), dadas de alta en index.css
│   └── media/            imágenes
├── components/
│   ├── landing/          componentes de la landing
│   │   ├── ui/           piezas base de la landing: buttons/, SectionTitle, SectionLabel, Reveal…
│   │   ├── layout/       header, footer…
│   │   └── <sección>/    p. ej. home/ (hero, servicios…), contact/
│   └── dashboard/        componentes de los paneles (cliente y admin)
│       ├── ui/           piezas base del dashboard: buttons/, SectionTitle, SectionLabel, modales, inputs, badges…
│       ├── layout/       header, sidebar, navegación inferior en celular…
│       ├── <ruta>/       p. ej. summary/, google/, visits/, contacts/…
│       └── <entidad>/    componentes de una entidad que se usan en varias rutas
├── layouts/              layouts de ruta (envuelven las páginas: LandingLayout, DashboardLayout…)
├── pages/                una página por ruta, agrupadas igual que components/
├── routes/               definición de rutas
├── utils/
│   ├── data/             datos de ejemplo para el diseño
│   └── motion/           variantes de animación (landing)
└── hooks/, services/, stores/, schemas/, types/   ← se usan en la fase de lógica, no ahora
```

### Reglas de agrupación

- **Landing y dashboard están separados por completo**, cada uno con su propio `ui/`, aunque un componente se vea igual en los dos (p. ej. hay botones de landing y botones de dashboard). Más adelante se decide si se unen.
- **Por ruta:** los componentes de una pantalla van en la carpeta de su ruta. La pantalla de resumen del panel es `pages/dashboard/summary/` y sus componentes van en `components/dashboard/summary/`.
- **Por entidad**, cuando una entidad tiene componentes que se usan en varias rutas: van en su propia carpeta (p. ej. `components/dashboard/charts/TimeChart.tsx`, usado en Google, Visitas y Contactos, o `components/dashboard/companies/CompanyCard.tsx`, usado en la lista de empresas y en su detalle). Mismo criterio que una carpeta `products/` usada por el catálogo y otras páginas.
- **`ui/`** = piezas genéricas de diseño, sin conocimiento de la app (botones, títulos, modales, inputs, badges, tarjetas base).
- **`layout/`** dentro de components = piezas de estructura (header, footer, sidebar). `src/layouts/` = el layout de la ruta que las acomoda.
- Los paneles del cliente y del admin pueden tener subcarpetas propias dentro de `dashboard/` si crecen (p. ej. `dashboard/admin/`).

## Reglas de diseño

### Colores

**Solo** los tokens definidos en `src/index.css` (`@theme`). Nada de colores sueltos (`#hex`, `bg-blue-500`, `text-gray-600`). Si falta un color, se agrega en `index.css` primero.

| Token | Color del manual | Uso |
|---|---|---|
| `ink` | Tinta `#13232F` | principal: texto principal, títulos, fondos oscuros |
| `signal` | Señal `#E2673B` | acento: acciones primarias y lo que debe resaltar |
| `dark-signal` | — | hover y presionado del acento |
| `mist` | Niebla `#EEF1F2` | fondo |
| `surface` | blanco | superficies (cards) y texto sobre fondos oscuros |
| `charcoal` | Carbón `#44606F` | texto corrido y secundario sobre fondo claro |
| `steel` | Acero `#5B7585` | bordes, iconos y datos secundarios; **nunca texto chico** (excepción: en el dashboard sí, como en el diseño aprobado: fechas, notas, ejes) |
| `active` | — | estado activo / correcto (p. ej. fuente conectada, "mejoró") |
| `alert` | — | estado de alerta (avisos, fuente con error) |

El dashboard además tiene tokens para la escala de grises y estados del diseño aprobado (`cloud`, `line`, `line-strong`, `haze`, `steel-dark`, `night`, `night-deep`, `shade`, `success-*`, `warning-*`, `danger-500`) y los de la marca de cada empresa (`brand-primary`, `brand-primary-contrast`, `brand-secondary`, `brand-accent`, `brand-accent-contrast`); todos están documentados en `index.css`.

Se usan como clases de Tailwind: `bg-signal`, `text-ink`, `border-steel`, `bg-mist`, `text-active`…; con opacidad: `bg-ink/90`.

- Los colores salen del manual de identidad de Menda Studio (`../panel-menda-diseno/referencias/`). `dark-signal`, `active` y `alert` no vienen en el manual: `active` y `alert` se dejan por si hacen falta para estados.
- **Modo oscuro:** queda a criterio de quien diseñe (si se hace y cómo se resuelve: variante `dark:`, tokens propios, logos claro y oscuro de cada empresa). Después se revisa y se ajusta. Si se hace, sus colores también van como tokens en `index.css`.
- **Colores de cada empresa:** el panel del cliente usa los colores de su marca (principal: header y menú activo; secundario: gráficas; acento: la cifra de contactos). Viajan como variables CSS que se aplican al layout del panel, también declaradas como tokens en `index.css` (con un valor por defecto), nunca como `#hex` en los componentes. El resto (fondos, bordes, grises, tipografía) es igual para todas las empresas.

### Tipografía

- Fuente: **DM Sans** (variable, local en `src/assets/fonts/`, declarada con `@font-face` en `index.css`). Es la fuente por defecto (`font-sans`) y la de la landing.
- **El dashboard (paneles, acceso, admin y 404) usa Outfit** (`font-outfit`), igual que el diseño aprobado, también para las cifras. Es variable y local (`outfit-latin-wght-normal.woff2`); la aplica `DashboardThemeProvider` al `body`. Donde el diseño usa `font-mono` (campos del admin) se queda la monoespaciada del sistema. Si se agrega otra fuente, se descarga el `.woff2`, se pone en `assets/fonts/` y se declara en `index.css`; **no** se carga desde Google Fonts.
- **Todo texto tiene exactamente dos tamaños: uno para < lg y otro para lg en adelante**, aunque sean iguales. Ej.: `text-sm lg:text-base`, `text-base lg:text-base`.
- **Solo los títulos** pueden tener más tamaños por breakpoint (`sm:`, `md:`, `lg:`, `xl:`…). Ver `SectionTitle`.
- **Excepción del dashboard:** los pocos textos que en el diseño aprobado cambian en otro breakpoint (la cifra de contactos `text-heading-five md:text-heading-four`, el texto del 404 `text-base sm:text-lg`) se quedan como en el diseño.

### Espaciados

- **Base 5** en todos los espaciados (margin, padding, gap, space-x/y): `2.5`, `5`, `10`, `15`, `20`, `25`, `30`… Para espacios muy pequeños se permite `1`.
- En general **no cambian por breakpoint**. Excepción: contenedores grandes como cards, que pueden reducirse en pantallas chicas (p. ej. `p-5 lg:p-10`).
- **Excepción del dashboard:** conserva los espaciados exactos del diseño aprobado (`gap-3`, `gap-4`, `p-6`, `md:gap-6`…), aunque no sean base 5. Lo nuevo que se agregue al dashboard sigue la base 5 salvo que copie una pieza existente.

### Iconos

- De `react-icons`. **Primero Heroicons v2** (`react-icons/hi2`); si el icono no existe ahí, se busca en otra librería de `react-icons`.
- El tamaño siempre con `size-*` y con tamaño por breakpoint: `size-4 lg:size-4.5`, `size-5 lg:size-6`.
- **Excepción del dashboard:** usa los iconos SVG propios del diseño aprobado, todos en `components/dashboard/icons/icons.tsx` (un archivo con todo el juego, a propósito). Un icono nuevo del dashboard se agrega ahí con el mismo trazo; si no hace falta que combine, se puede usar Heroicons v2.

### Títulos y etiquetas

- **Todo título usa `SectionTitle`** (uno en `landing/ui/` y otro en `dashboard/ui/`): `h1` y `h2` comparten el mismo estilo base y solo cambian de tamaño. No se escriben `<h1>`/`<h2>` sueltos con clases propias.
- Las etiquetas o subtítulos cortos (sobre un título, encabezado de grupo) usan `SectionLabel`.
- Hoy son una **plantilla base**: su diseño final se define dentro del componente, en un solo lugar, y todas las páginas lo heredan.

### Botones

- Cada `ui/buttons/` tiene `styles.ts` (clases compartidas: base, variantes, ancho, icono) y `types.ts` (solo los tipos **compartidos** por todos los botones: variante, ancho…), y los componentes que los usan: `ActionButton` (acción / submit) y `LinkButton` (navegación con `Link` de React Router).
- El tipo de props de cada botón (`TActionButtonProps`, `TLinkButtonProps`) va **dentro de su propio archivo**, no en `types.ts`, porque solo se usa ahí. Regla general: un tipo va en un archivo de tipos solo si lo usan varios archivos.
- `ActionButton` acepta `loading` y `loadingText` (se deshabilita mientras carga). `LinkButton` recibe `href`: si es una URL externa (`http…`) abre en otra pestaña; si es una ruta interna, navega con React Router.
- En la landing los botones llevan una flecha fija; en el dashboard no, y el icono (si lo lleva) se pasa en `children` con `BUTTON_ICON`.
- Un botón nuevo (p. ej. `IconButton`) importa los estilos de `styles.ts`; no repite clases. Una variante nueva se agrega en `styles.ts` y en `types.ts`.

### Animaciones (solo landing)

- **La landing** anima la entrada de los elementos a la vista con el componente `Reveal` (`components/landing/ui/Reveal.tsx`) y las variantes de `src/utils/motion/` (p. ej. `<Reveal variants={fadeUp}>`). `RevealOnLoad` anima al montar.
- Las animaciones nuevas se agregan como variantes en `utils/motion/` con la misma forma (`hidden` / `show`) y se usan a través de `Reveal`. Las animaciones más complejas pueden tener su propio componente, siguiendo la misma organización.
- **El dashboard no tiene animaciones de entrada**: debe sentirse profesional y rápido. Solo transiciones sutiles de estado (hover, focus, abrir y cerrar un modal o menú).

## Convenciones de código

- Código (nombres de componentes, props, variables, archivos) en **inglés**; todo texto visible en **español de México**.
- Componentes con export nombrado (`export const CompanyCard = …`), un componente por archivo, nombre del archivo = nombre del componente.
- Tipos con prefijo `T` (`TButtonVariant`, `TCompanyCardProps`).
- Variantes con objetos de clases (`const SIZE = { … } as const`) en lugar de condicionales largos en el `className`.
- Accesibilidad básica: `alt` en imágenes, `aria-label` en botones que solo tienen icono, foco visible.
