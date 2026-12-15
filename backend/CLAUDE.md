# Menda Panel — backend

Este archivo es el `CLAUDE.md` del backend. Tiene dos partes:

- **Parte 1 (proyecto):** qué es la app, qué decisiones ya se tomaron, la base de datos, las rutas y qué hace cada quien.
- **Parte 2 (arquitectura):** las reglas de la plantilla de backend (stack, capas, validación, errores, etc.). Los ejemplos con `Item` son genéricos.

Si algo de la Parte 2 choca con la Parte 1, **manda la Parte 1**.

---

# PARTE 1 — El proyecto

## 1. Qué es

Menda Studio es un estudio de dos personas en Guadalajara (Alejandro y Francisco) que construye sitios web a medida para negocios y les instala la medición que dice cuántos contactos les trajo el sitio. Lo que vende es **visitas → contactos**. Lo que pasa después del contacto no es asunto del panel.

**El panel** es una sola app para todas las empresas clientes. Cada empresa entra con su cuenta y ve solo sus datos, con su logo y sus colores: si la encuentran en Google, quién llega, si le interesa y si la contactan. Cada cifra trae su explicación en lenguaje simple (eso vive en el frontend). Primer cliente: **dilae.com.mx**.

**Este backend es solo la API.** Hace dos cosas:

1. **Guarda quién es quién:** cuentas, empresas, marca y configuración de cada empresa, más los documentos legales.
2. **Lee la analítica de fuentes externas** (Google Analytics 4, Search Console y PostHog opcional) usando la configuración de cada empresa.

**La analítica no se guarda en la base de datos en la fase 1.** Son lecturas en vivo con caché en memoria. El guardado diario es de la fase 2.

### Qué nunca dice el panel (aplica a cualquier mensaje o dato que genere la API)

- Resultados de SEO a 30 días (Google tarda de 3 a 6 meses).
- Cuántos clientes o ventas va a ganar la empresa, ni porcentajes de crecimiento prometidos.
- Nada sobre lo que pasa después del contacto.

## 2. Estado actual

**Modelos listos** (compilan con TypeScript 6.0.3 y el `tsconfig` de la Parte 2; son la fuente de verdad del esquema):

```
src/models/user/admin/ Admin.ts, AdminToken.ts
src/models/user/owner/ Owner.ts, OwnerToken.ts
src/models/company/    Company.ts, CompanyBranding.ts, DataSource.ts, ConversionDefinition.ts, SiteSection.ts, Invitation.ts
src/models/legal/      TermsOfService.ts, PrivacyNotice.ts
src/types/enums/       admin, owner, user (`AccountType`), error, invitation (.enums.ts) y company/ (company, dataSource, conversionDefinition)
```

La tabla de índices está en el apéndice.

**Adaptado de Jormenda, ya limpio:** `config/`, `utils/`, `middleware/`, `controllers/`, `services/`, `repositories/`, `routes/`, `types/`, `emails/` (textos de Menda Studio; colores temporales) y `seeds/`. No queda código de Jormenda (Worker, workday, Catalog, Warning…). Orden de trabajo en la sección 13.

## 3. Decisiones ya tomadas

La especificación original de Menda (`menda-dashboard-especificacion.md`) estaba pensada para Mongo y Next.js. Estas decisiones la reemplazan:

| Tema | Decisión |
|---|---|
| Base de datos | PostgreSQL con Sequelize (no Mongo) |
| Frontend | SPA con React + Vite, en el mismo dominio que la API (Nginx: `/api` → backend). La cookie se comparte |
| Cuentas | **Dos tablas separadas:** `Admin` (equipo de Menda) y `Owner` (cliente), cada una con su `tokenVersion` y su tabla de tokens (`AdminToken`, `OwnerToken`). Así lo pide la plantilla |
| Usuario ↔ empresa | **MVP: un usuario por empresa.** Se guarda como `Owner.companyId` (sin `@Unique`), así que el esquema ya permite varios usuarios por empresa cuando haga falta, sin migrar. No hay tabla puente |
| Roles del cliente | **Sin roles.** La cuenta del cliente se llama **`Owner`** (dueño). `Admin` y `Owner` viven en `models/user/` (`admin/` y `owner/`); `AccountType` (`admin`/`owner`) es el tipo de cuenta del JWT |
| `Owner.isActive` | **Existe desde ya** (por defecto `true`) para que el auth no cambie cuando haya varios usuarios por empresa. `authOwner` y el login lo revisan (`ACCOUNT_DISABLED`). En el MVP, para cortar el acceso a una empresa se usa `Company.isSuspended` |
| `InvitationType` | **No existe.** La invitación siempre crea un `Owner` en una empresa que ya existe; si es el primero o uno adicional se sabe por los usuarios de la empresa |
| Alta de cuentas | **Por invitación del admin.** El admin crea y configura la `Company` (marca, fuentes, contactos, secciones); después crea una `Invitation` para esa empresa. **La invitación solo crea el `Owner`**, nunca la empresa. El `Owner` se crea hasta ese momento con su contraseña y el legal aceptado, por eso `password` y los campos legales nunca son `null`. Después verifica su correo (`isVerified`). Detalle en la sección 6 |
| Idioma | Código en inglés. Todo lo que ve el usuario, en español. Los valores de los enums van en inglés (`panel`, `ga4`) y el frontend los traduce |
| Legal | Igual que en Jormenda: `TermsOfService` y `PrivacyNotice` con versiones y caché de 10 minutos, aceptación guardada en `Owner`. Sin `audience` porque solo hay un tipo de cuenta con legal. Los `Admin` no aceptan nada |
| Analítica | Lecturas en vivo a GA4, Search Console y PostHog. Caché en memoria. Nada se guarda en la base en la fase 1 |
| Contactos | Cada contacto es un evento clave de GA4. PostHog es opcional por empresa |
| Periodo | La API recibe `period` con estos valores en inglés: `today`, `month`, `7days`, `30days` (por defecto), `6months`, `12months`, `all`. El frontend los traduce a la URL en español |
| Contraste de colores | Lo calcula el frontend. El backend solo valida que cada color sea `#RRGGBB` |
| Datos de la empresa | **Solo el admin los edita** (nombre, dominio, plan, blog, marca, fuentes, contactos y secciones). El `Owner` no edita su empresa: solo la ve |
| `publicId` | **No se usa.** La cuenta y la empresa del cliente salen de la sesión, nunca de la URL. En las rutas del admin (panel interno) viaja el `id` numérico. Esto reemplaza la regla de `publicId` de la Parte 2 |

## 4. Quién hace qué

**Francisco: cuentas, empresas y configuración**
- `config/` (env, db, cors, limiter, nodemailer), `utils/` (error, jwt, password, token, deleteFiles), `middleware/error.ts`, `middleware/reqValidation.ts`.
- Auth completo de `Admin` y `Owner`: login, registro por invitación, verificación de correo, recuperación, cambio de correo y de contraseña, middlewares `authAdmin` y `authOwner`.
- Legal (sección 6).
- CRUD de admin: invitaciones, empresas, marca (logos con multer + sharp), fuentes, contactos y secciones.
- Seed.

**Alejandro: analítica**
- `config/google.ts` (cuenta de servicio) y los tres repositorios (`googleAnalytics`, `searchConsole`, `posthog`), recibiendo la configuración de la empresa (sección 8).
- `services/analytics/` (uno por pantalla) con caché por empresa + pantalla + periodo.
- Controllers y rutas de analítica, y los endpoints "Probar conexión" y "Ver conteo de los últimos 30 días".

**El contrato entre los dos:** para cualquier ruta de analítica, los middlewares de Francisco ya validaron que la empresa existe (y, para el cliente, que no está suspendida) y dejan en la petición **solo la empresa base**:

```ts
req.company // instancia de Company, sin relaciones (findByPk)
```

Alejandro nunca consulta usuarios ni valida empresas. El controller le pasa al service `req.company.id` (o `req.company` si necesita algún campo base, como `hasBlog`) y el periodo; **el service trae lo que esa pantalla necesite** (`dataSources`, `conversionDefinitions`, `siteSections`…) con sus propios repositorios:

```ts
AnalyticsService.getSummary(req.company.id, period)
```

Así cada pantalla consulta solo las tablas que usa, en lugar de cargar todas las relaciones en cada petición.

## 5. Base de datos (fase 1: 11 tablas + `Invitation`)

Convenciones de la Parte 2: tablas en PascalCase singular, `id` numérico (sin `publicId`), enums con `DataType.ENUM(...Object.values(X))`, únicos compuestos en `@Table({ indexes })`.

| Tabla | Para qué | Campos |
|---|---|---|
| **Admin** | Equipo de Menda | `id`, `name`, `email` (único), `pendingEmail`, `password`, `isActive`, `tokenVersion`, `lastAccessAt`, fechas |
| **AdminToken** | Enlaces del admin | `adminId`, `type` (`password_reset`/`email_change`), `tokenHash` (único), `expiresAt`, `usedAt`, `revokedAt` |
| **Owner** | Persona de la empresa cliente | `id`, `companyId`, `fullName`, `email` (único), `pendingEmail`, `avatar`, `password`, `isVerified`, `isActive`, `tokenVersion`, `lastAccessAt`, `privacyNoticeId`, `privacyAcceptedAt`, `termsOfServiceId`, `termsAcceptedAt` (todos obligatorios: se llenan al aceptar la invitación), fechas |
| **OwnerToken** | Enlaces del cliente | `ownerId`, `type` (`email_verification`/`password_reset`/`email_change`), `tokenHash` (único), `expiresAt`, `usedAt`, `revokedAt` |
| **Company** | Cada cliente | `id`, `name`, `domain` (único), `plan` (`panel`/`reading`/`reading_fix`), `hasBlog`, `isSuspended`, `suspensionReason`, fechas |
| **CompanyBranding** | Logo y colores (1:1 con Company) | `id`, `companyId` (único), `logoLight`, `logoDark`, `primaryColor`, `secondaryColor`, `accentColor` |
| **DataSource** | Conexiones externas | `companyId`, `type` (`ga4`/`gsc`/`posthog`), `identifier`, `status` (`ok`/`error`/`off`), `lastError`, `lastTestedAt`. Único (`companyId`, `type`) |
| **ConversionDefinition** | Qué cuenta como contacto | `companyId`, `channel` (`whatsapp`/`form`/`phone`/`email`/`chat`, guardado como STRING), `label`, `source` (`ga4`/`posthog`), `rule`, `isActive`. Único (`companyId`, `channel`) |
| **SiteSection** | Cómo se agrupan las páginas | `companyId`, `name`, `pathPrefix`, `sortOrder`, `countsAsInterest`. Único (`companyId`, `pathPrefix`) |
| **Invitation** | Enlace para crear el `Owner` de una empresa que ya existe | `id`, `companyId` (obligatorio), `recipientNote`, `tokenHash` (único), `expiresAt` (72 h), `usedAt`, `revokedAt`, `createdById` → `Admin`, fechas. El estado (`InvitationStatus`: `pending`/`used`/`revoked`/`expired`) se calcula, no se guarda |
| **TermsOfService** | Versiones de los términos | `version` (único), `content`, `publishedAt` |
| **PrivacyNotice** | Versiones del aviso de privacidad | `version` (único), `content`, `publishedAt` |

- `Company.plan` existe desde la fase 1 aunque todavía no cambie nada en pantalla.
- `CompanyBranding` tiene colores por defecto provisionales.
- Borrado: `RESTRICT` para `Owner → Company` y `Owner → documentos legales`; `CASCADE` en tokens y en las tablas de configuración de la empresa.
- Hasta que se pase a migraciones, `db.sync({ alter: true })` en desarrollo (pregunta antes de pasar a migraciones).

**Fase 2 (no crear todavía, solo dejar el diseño abierto):** `DailyMetric`, `SearchQueryDaily`, `Recommendation`, `RecommendationState` (`new`, `done`, `not_applicable`, `menda_fixing`, `fixed`), `Insight` (nota del mes), `Alert`.

## 6. Sesión, auth y legal

### Sesión

- Un JWT en cookie `httpOnly` con `{ id, type: 'admin' | 'owner', tokenVersion }`. Mismo comportamiento que la Parte 2 (Secure en producción, `SameSite=Lax`, también acepta `Authorization: Bearer`).
- `authAdmin` busca en `Admin` y deja en `req.admin` (`TSessionQuery`: `id`, `isActive`, `tokenVersion`). `authOwner` busca en `Owner` y deja en `req.owner` (`TOwnerSessionQuery`: lo mismo más `companyId`, `privacyNoticeId`, `termsOfServiceId`). Los dos revisan `tokenVersion` (401) e `isActive` (403 `ACCOUNT_DISABLED`). Viven en `middleware/auth.ts`.
- El JWT del admin se firma con `ADMIN_SECRET_KEY` y dura 2 h; el del owner con `SECRET_KEY` y dura 12 h (`utils/jwt.ts`).
- Un token de un tipo en una ruta del otro tipo es 401. El frontend manda al login que corresponde.
- Códigos de error de acceso (`ErrorCode`): `ACCOUNT_DISABLED` (`Admin` o `Owner` con `isActive = false`), `COMPANY_SUSPENDED` (la empresa del `Owner` tiene `isSuspended = true`; lo revisa `companyApproved` en `middleware/company/company.ts`, que además deja `req.company`), `LEGAL_ACCEPTANCE_REQUIRED`. Más `RATE_LIMIT_EXCEEDED` del limiter. `ErrorCode` solo tiene esos tres; `RATE_LIMIT_EXCEEDED` lo pone el limiter como texto.
- Login: mensaje genérico "Correo o contraseña incorrectos". "Olvidé mi contraseña" responde siempre igual. Contraseña de 8 a 72 caracteres, bcrypt.

### Flujos

1. **Invitar (admin):** `POST /api/admin/invitations` con `{ companyId, recipientNote? }` crea la `Invitation` de esa empresa (vence en 72 h; 404 si la empresa no existe) y devuelve el token para que el admin copie el enlace. El admin puede listarlas y revocarlas. **Pendiente:** el correo de invitación (no existe en `AuthEmail`) y decidir qué pasa si la empresa ya tiene un `Owner` o una invitación pendiente (409, o que la nueva revoque la pendiente); hoy no se revisa.
2. **Abrir el enlace:** antes de mostrar el formulario, el frontend llama a `POST /api/auth/owner/invitation/check`, que solo confirma que la invitación sigue activa (`InvitationController.checkInvitation`, después de `validateInvitationToken`), para no mostrar el formulario si ya no sirve. `register` la vuelve a validar. Vencida, usada o revocada → "pídele una nueva a Menda", sin más detalle.
3. **Registrarse:** `POST /api/auth/owner/register` con el token de la invitación, nombre, correo, contraseña y **`acceptLegal: true`**. En una transacción: crea el `Owner` con `companyId` de la invitación y las versiones vigentes de términos y aviso con su fecha, y marca la invitación como usada (`UPDATE … WHERE usedAt IS NULL AND revokedAt IS NULL`; 0 filas → 409, para que no se use dos veces). Manda el correo de verificación (`OwnerToken` `email_verification`).
4. **Verificar correo:** `POST /api/auth/owner/verify-email` pone `isVerified = true`. Hay reenvío (`…/resend-verify-email`).
5. **Recuperar contraseña:** `forgot-password` → `reset-password/check` → `reset-password`. Al cambiarla se incrementa `tokenVersion`.
6. **Cambiar correo:** se guarda en `pendingEmail` y se confirma con un token `email_change`.

- Generar un token nuevo revoca los anteriores del mismo tipo.
- "Olvidé mi contraseña" y el reenvío de verificación responden igual exista o no el correo.

### Legal (copiado de Jormenda, simplificado)

- `LegalService` mantiene en memoria (promesa, recarga cada 10 minutos) la lista de versiones. La vigente es la más reciente cuyo `publishedAt` ya pasó.
- `LegalService` (`services/Legal.service.ts`), solo para `Owner`:
  - `getCurrentVersionIds()` → `{ privacyNoticeId, termsOfServiceId }` vigentes (lo usan también el registro y la aceptación).
  - `hasPendingLegal(owner)` compara `owner.privacyNoticeId` y `owner.termsOfServiceId` contra las vigentes.
  - `acceptLegal(ownerId)` guarda las vigentes con su fecha (`OwnerRepository.acceptLegal`).
  - `getCurrentPrivacyNotice()` / `getCurrentTermsOfService()` para las rutas públicas; responden `{ status, privacyNotice }` y `{ status, termsOfService }`.
- Middleware `ownerLegalAccepted`: si hay algo pendiente responde 403 con `LEGAL_ACCEPTANCE_REQUIRED`. Va en todos los routers del `Owner` **menos** en el router de legal (si no, nadie podría aceptar).
- Router `/api/legal`:
  - `GET /api/legal/privacy-notice` (público)
  - `GET /api/legal/terms` (público)
  - `POST /api/legal/owner/accept` (`authOwner` + `validateAcceptLegalInput`)
- Cuando se publique una versión nueva, el siguiente acceso de cada usuario dispara el aviso y debe aceptar de nuevo.

## 7. Rutas de la API

Reglas de la Parte 2: singular = la cuenta de la sesión; plural = lo que se gestiona. Los endpoints de creación no devuelven la entidad. Todo está bajo `/api`.

**Sin sesión (`/api/auth`)**

| Ruta | Para qué |
|---|---|
| `POST /auth/owner/login`, `POST /auth/admin/login` | Login (limiter de login; el admin tiene el suyo) |
| `GET /auth/owner/me`, `GET /auth/admin/me` | Sesión: datos de la cuenta (el owner trae además su empresa con marca y plan, y `pendingLegal`). Solo llevan `authOwner` / `authAdmin` |
| `POST /auth/admin/register` | Solo en desarrollo (`IS_DEV`) |
| `POST /auth/logout` | Borra la cookie |
| `POST /auth/owner/invitation/check`, `POST /auth/owner/register` | Registro con invitación |
| `POST /auth/owner/verify-email`, `POST /auth/owner/resend-verify-email` | Verificación de correo |
| `POST /auth/owner/forgot-password`, `POST /auth/owner/reset-password/check`, `POST /auth/owner/reset-password` | Recuperación del cliente |
| `POST /auth/owner/confirm-email-change` | Confirmar cambio de correo del cliente |
| `POST /auth/admin/forgot-password`, `POST /auth/admin/reset-password/check`, `POST /auth/admin/reset-password` | Recuperación del admin |
| `POST /auth/admin/confirm-email-change` | Confirmar cambio de correo del admin |

**Legal (`/api/legal`):** ver sección 6.

**El cliente: sesión de `Owner` (`authOwner` + `ownerLegalAccepted` + `companyApproved` en todo el router)**

La empresa sale de la sesión (`owner.companyId`), **nunca de la URL**. La sesión (`GET /auth/owner/me`) vive en el router de auth.

Definido (`routes/user/Owner.routes.ts` → `/api/owner`; controller listo, `OwnerService` con las firmas y "pendiente de implementar"):

| Ruta | Para qué |
|---|---|
| `GET /owner` | Perfil (`fullName`, `email`, `pendingEmail`, `avatar`) |
| `PATCH /owner` | Cambiar nombre |
| `PATCH /owner/avatar`, `DELETE /owner/avatar` | Subir (multer + WebP) o quitar la foto |
| `PATCH /owner/password` | Cambiar contraseña (pide la actual; devuelve cookie nueva) |
| `PATCH /owner/email` | Pedir cambio de correo (manda el enlace a `pendingEmail`) |

Su empresa (`routes/company/Company.routes.ts` → `/api/company`). El `Owner` **no edita** su empresa; eso lo hace el admin.

Listo (Alejandro): `GET /company/analytics/…` (tabla de abajo, router `routes/analytics/Analytics.routes.ts`).

Pendiente: `GET /company/sources`, estado de las conexiones (solo lectura).

| Ruta | Para qué |
|---|---|
| `GET /company/analytics/summary?period=` | Resumen |
| `GET /company/analytics/search?period=` | "¿Te encuentran en Google?" |
| `GET /company/analytics/visits?period=` | "¿Quién llega y le interesa?" |
| `GET /company/analytics/contacts?period=` | "¿Te contactan?" |
| `GET /company/analytics/blog?period=` | Blog (404 si la empresa no tiene blog) |
| `GET /company/analytics/realtime` | Personas en el sitio ahora |

**El admin de Menda: router `/api/admin` (`routes/user/Admin.routes.ts`, todo con `authAdmin`)**

Listo:

| Ruta | Para qué |
|---|---|
| `PATCH /admin/account/email`, `PATCH /admin/account/password` | Mi cuenta (correo y contraseña) |
| `GET /admin/invitations` | Lista de todas las invitaciones (no se filtran por empresa), con filtro por estado y cursor |
| `POST /admin/invitations` | Crear invitación: `{ companyId, recipientNote? }`. 404 si la empresa no existe. Devuelve el token |
| `PATCH /admin/invitations/:invitationId/revoke` | Revocar una invitación pendiente |
| `GET /admin/companies` | Lista con filtro `isSuspended` y cursor. **Falta:** por empresa, el estado de cada fuente (`dataSources`: `type`, `status`) y su `owner` (`fullName`, `email`, `isVerified`, `lastAccessAt`), que pide la lista del frontend |
| `GET /admin/companies/:companyId` | Detalle con `branding`, `dataSources`, `conversionDefinitions` y `siteSections`. **Falta:** su `owner` (pestaña Usuarios del frontend) |
| `POST /admin/companies` | Alta de empresa con **todas sus relaciones** (`TCreateCompanyDto`): datos, `branding` (colores; los que falten toman el valor por defecto), `dataSources`, `conversionDefinitions` y `siteSections`, en una sola transacción. Valida que no se repita el tipo de fuente, el canal ni la ruta de sección. Solo responde el mensaje. Va en `multipart/form-data` con `logoLight` y `logoDark` opcionales (multer + WebP); `hasBlog`, `branding`, `dataSources`, `conversionDefinitions` y `siteSections` van como JSON en texto y los convierte `parseJsonFields` |
| `PATCH /admin/companies/:companyId/suspend` | Suspender con `reason` (`isSuspended`, `suspensionReason`) |
| `PATCH /admin/companies/:companyId/reactivate` | Quitar la suspensión |
| `POST /admin/companies/:companyId/sources/:type/test` | "Probar conexión" (Alejandro) |
| `GET /admin/companies/:companyId/conversions/:conversionId/count` | "Ver conteo de los últimos 30 días" (Alejandro) |
| `GET /admin/companies/:companyId/analytics/…` | "Ver como cliente": el mismo router de analítica del cliente, con `validateCompanyExists` en lugar de `companyApproved` (Alejandro) |

Pendiente:

| Ruta | Para qué |
|---|---|
| `PATCH /admin/companies/:companyId` | Editar los datos de la empresa (`name`, `domain`, `plan`, `hasBlog`) con su propio DTO (`TUpdateCompanyDto`). Reemplaza a `TUpdateCompanyInfoDto` de `types/company/company.dtos.ts`, que era para el `Owner` y se quita |
| `PATCH /admin/companies/:companyId/branding` | Logos (multer + sharp → WebP) y cambio de colores |
| `PUT /admin/companies/:companyId/sources/:type` | Crear o actualizar una fuente |
| `GET/POST/PATCH/DELETE /admin/companies/:companyId/conversions…` | Qué cuenta como contacto |
| `GET/POST/PATCH/DELETE /admin/companies/:companyId/sections…` | Secciones del sitio |

Los controllers de analítica son los mismos para el cliente y el admin. Lo único que cambia es cómo se llena `req.company` (siempre la empresa base; las relaciones las trae el service):
- cliente: `companyApproved` (por la sesión; también responde 403 `COMPANY_SUSPENDED` si la empresa está suspendida);
- admin: `validateCompanyIdParam` + `validateCompanyExists` (por `id` en la URL).

**Más adelante (🕓):** varios usuarios por empresa (invitar a más personas y activar o desactivar cada una con `Owner.isActive`, que ya existe).

## 8. Analítica (Alejandro)

### Cómo se conectan los datos

El sitio del cliente solo lleva las etiquetas normales de GA4 y los eventos de contacto. **No lleva código del panel.** La API lee por servidor. Las llaves nunca llegan al frontend.

- **GA4 y Search Console:** una **cuenta de servicio** de Menda (`GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY` en el `.env`, librería `google-auth-library`) con la Google Analytics Data API y la Search Console API activadas. Por cada empresa, el cliente (o Menda) agrega ese correo como **Lector** en GA4 y con permiso **Restringido** en Search Console. El ID de propiedad (`492445778` o `properties/492445778`) y la URL (`sc-domain:dilae.com.mx` o `https://…/`) viven en `DataSource.identifier`.
- **PostHog: fuera de la fase 1.** El panel usa solo GA4 y Search Console: no hay repositorio, ni "Probar conexión", ni variables de PostHog. La fuente `posthog` siempre sale `off` y las `ConversionDefinition` con `source = posthog` se ignoran. La comprobación de que los contactos cuadran (GA4 contra PostHog en dilae) se hace con consultas HogQL sueltas, fuera del panel.
- **Contactos:** cada contacto es un evento clave de GA4: `contacto_whatsapp`, `contacto_telefono`, `contacto_correo`, `contacto_formulario`, `contacto_chat`. Los nombres de evento viven en `ConversionDefinition.rule` (se cuenta `eventCount` filtrando por `eventName`, y aparte las personas distintas con `totalUsers`). **Abrir el chat no es contacto**: solo cuenta enviar el primer mensaje.
- **Cómo los manda dilae** (`views/layout.php` de su sitio): `contacto_chat` con `Tawk_API.onChatMessageVisitor` (el primer mensaje del visitante; `onChatStarted` no cuenta) y una sola vez por visita con `sessionStorage`; `contacto_whatsapp` con el clic en cualquier enlace a `wa.me`; `contacto_telefono` con el clic en `tel:`; `contacto_formulario` con el `submit` de `.formulario-contacto-moderno`. Todos con `transport_type: 'beacon'`. Antes solo PostHog los contaba, por evento y reiniciando el chat en cada página: de ahí las 102 "conversiones" contra un embudo casi vacío.
- **Embudo:** reporte de embudos de la API de GA4 (`v1alpha`, `runFunnelReport`; si cambia, se ajusta `getFunnel` en el repositorio). Embudo cerrado de personas: `visited` (`session_start`) → `interested` (una página de alguna sección con `SiteSection.countsAsInterest`, con la misma regla que `sectionOf`; se omite si no hay. Los pasos del embudo no aceptan `pagePath`, así que se filtra `unifiedPagePathScreen` con una expresión regular) → `contacted` (algún evento de contacto). Si falla, `funnel` es `null` y el resto de la pantalla sigue.
- **Secciones:** una ruta pertenece a la sección de prefijo más largo; `/` solo agrupa la portada, y `/productos` agrupa `/productos` y `/productos/…` pero no `/productos-nuevos` (`AnalyticsCalc.sectionOf`).
- **Blog:** son las rutas que empiezan con el `pathPrefix` de la sección que empieza con `/blog` (si no hay, `/blog`). Sin `hasBlog` responde 404.

### Qué se reutiliza de Octa (`octa-studio-backend`)

| De Octa | Qué cambia |
|---|---|
| `config/google.ts` (cuenta de servicio) | Nada |
| `repositories/googleAnalytics.repository.ts` | Recibe el ID de propiedad de la empresa en lugar de `GA_PROPERTY_ID`. `sectionOf()` lee `SiteSection`. Se agrega ciudad, tasa de interacción, tiempo de interacción y canal de los contactos |
| `repositories/searchConsole.repository.ts` | Recibe la URL de la empresa. Se agregan impresiones, CTR, posición, series en el tiempo, páginas y la comparación contra el periodo anterior |
| `repositories/posthog.repository.ts` | No se usa en la fase 1 |
| `services/analytics.service.ts` | Se divide por pantalla. Caché por empresa |
| `utils/periods.ts` | Se agrega el periodo anterior equivalente para las comparaciones |

**Se quita** de lo que muestran Octa y dilae hoy: horas de mayor actividad, nuevos contra recurrentes, tiempo por sección, tasa de rebote (se cambia por tasa de interacción) y búsquedas internas.

### Qué devuelve cada pantalla

- Cada cifra principal es `{ current, previous }`: el valor del periodo y el del **periodo anterior equivalente**, para que el frontend muestre "▲ 12% contra los 30 días anteriores". `7days` y `30days` se comparan con los N días anteriores; `month`, `6months` y `12months`, con el mismo tramo uno, seis o doce meses antes (si el día no existe, el último del mes). **`today` y `all` no se comparan:** `previousRange` y cada `previous` son `null` (`utils/periods.ts`).
- Cada respuesta trae el estado de cada fuente (`ok`, `error`, `off`) y `partial: true` si alguna falló. Si una fuente falla, el resto de la respuesta sigue funcionando.
- Una fuente `off` nunca devuelve ceros como si fueran datos reales: devuelve `null`.
- Los textos de "qué significa" **no** viven en la API; son fijos y están en el frontend.
- Pantallas y qué lleva cada una:
  - **summary:** una cifra principal por pregunta (contactos, impresiones/clics, visitas, tasa de contacto).
  - **search:** impresiones, clics, "de cada 100 que te vieron, entraron" (CTR), posición media, cada una en serie de tiempo; tabla de búsquedas (todas, las que suben, las que bajan); páginas que más entran desde Google.
  - **visits:** visitas y personas en el tiempo; de dónde llegan; ciudad (top 10); dispositivo; tasa y tiempo de interacción; páginas más vistas.
  - **contacts:** contactos totales y por canal en el tiempo; "de cada 100 visitas, te contactaron"; embudo con el porcentaje de un paso al siguiente.
  - **blog:** solo si `hasBlog`. Vistas, artículos más leídos y de dónde llegan.
  - **realtime:** personas en el sitio ahora.
- Search Console entrega los datos con 2 o 3 días de retraso (el frontend avisa en `today` y `7days`) y guarda unos 16 meses. Se piden con `dataState: "all"` (incluye los datos frescos, aún provisionales), para que las cifras coincidan con la interfaz de Search Console. Aun así, **toda respuesta con datos de Search Console (summary y search) trae `gscDataUntil`**: la última fecha con datos (`YYYY-MM-DD`; `null` si la fuente está `off` o falló). En search, "hoy" es un solo día (Search Console no tiene horas).
- **Búsquedas que suben y bajan:** se compara cada búsqueda entre los dos periodos por cambio de clics (desempate: impresiones) y **se ignoran las que tienen menos de 20 impresiones en los dos periodos** (`MOVERS_MIN_IMPRESSIONS`). En `today` y `all` las dos listas son `null`.
- Rutas: un solo router (`routes/analytics/Analytics.routes.ts`) montado en `/api/company/analytics` (cliente) y en `/api/admin/companies/:companyId/analytics` (admin, "Ver como cliente"). Pantallas: `summary`, `search`, `visits`, `contacts`, `blog`, `realtime`; todas aceptan `?period=` menos `realtime`.
- Admin: `POST /api/admin/companies/:companyId/sources/:type/test` (`ga4` o `gsc`) hace una consulta mínima y guarda `status`, `lastError` (en español) y `lastTestedAt`. `GET /api/admin/companies/:companyId/conversions/:conversionId/count` da eventos y personas de los últimos 30 días de un contacto de GA4.
- Leer nunca cambia `DataSource.status`: una fuente `off` (o sin fila) no se consulta; una en `error` se vuelve a intentar. Eso solo lo cambia "Probar conexión".

### Caché

- En memoria (`services/analytics/AnalyticsCache.service.ts`), **llave = empresa + pantalla + periodo**. 10 minutos para `today`, 1 hora para lo demás y 1 minuto para `realtime`. Se guarda la promesa para que varias peticiones esperen la misma consulta. Una consulta fallida **o una respuesta con `partial: true`** se olvida para reintentar. "Probar conexión" borra la caché de esa empresa.
- Ante un fallo de cuota (429), de Google (5xx) o de red se reintenta una vez a los 500 ms; los 4xx (permisos, ID mal) no se reintentan.
- GA4 limita las consultas por propiedad al día: cada pantalla pide solo lo que muestra.
- Fase 2: una tarea diaria en `jobs/` que guardará las cifras por día en la base.

## 9. Personalización por empresa

**Cambia por empresa:** logo (claro y oscuro) y nombre; color principal (header y menú activo), secundario (gráficas) y de acento (la cifra de contactos); qué cuenta como contacto y con qué nombre; secciones del sitio y si tiene blog; qué fuentes tiene conectadas.

**No cambia:** estructura, pantallas, orden de las tarjetas, textos de "qué significa", tipografías, fondos, bordes y grises.

El branding viaja dentro de `GET /auth/owner/me` (cliente, `TOwnerMeQuery`) y del detalle de empresa (admin).

## 10. Variables de entorno (además de las de la Parte 2)

`DATABASE_URL`, `SECRET_KEY`, `ADMIN_SECRET_KEY`, `FRONTEND_URL`, `PORT`, `UPLOADS_PATH`, más:

- `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY` (con `\n` escapados en una sola línea; `env.ts` los convierte)
- `ANALYTICS_TIMEZONE` (por defecto `America/Mexico_City`)
- PostHog queda fuera de la fase 1: sin `POSTHOG_*` por ahora.
- Datos del correo saliente (invitación, verificación y recuperación): por definir proveedor.

Todo se lee en `config/env.ts`. El `.env` nunca se sube ni se imprime.

**Base de datos compartida en Neon** (proyecto `damp-bird-85895359`, AWS US East 1): solo se usa `DATABASE_URL`, sin la CLI de Neon. `config/db.ts` activa SSL cuando la base no es local. Con la base compartida, `db.sync({ alter: true })` ajusta las tablas a los modelos de quien levante el servidor: los cambios de modelos se avisan antes.

## 11. Fases

Un paso a la vez. Cada fase se termina y se usa antes de empezar la siguiente.

- **Fase 1 (este trabajo):** panel base con las 4 preguntas, cada empresa configurada por Menda desde `/admin`, GA4 + Search Console, PostHog opcional. Terminada cuando el dueño de dilae entiende su panel sin ayuda y los contactos cuadran.
- **Fase 2:** recomendaciones con reglas (12 reglas, sin IA), nota del mes, guardado diario de cifras, alertas por correo. Aquí se vuelve relevante `Company.plan`.
- **Fase 3:** panel para empresas que no son de Menda.
- **Fase 4:** registro propio con OAuth, asistente de conexión, pagos y resumen con IA.

Fuera de todas las fases por ahora: CMS de cada sitio, reportes en PDF, app nativa, analítica de redes sociales o anuncios.

## 12. Seed de desarrollo (`seeds/seed.ts`)

- Un `Admin` (correo de Menda).
- Una versión de `TermsOfService` y una de `PrivacyNotice` con `publishedAt` en el pasado.
- La empresa `dilae.com.mx` con su `CompanyBranding`, una fila de `DataSource` por tipo en `off`, las `ConversionDefinition` de ejemplo y algunas `SiteSection`.
- Un `Owner` de dilae (`dueno@dilae.com.mx`), verificado y con el legal aceptado.
- Las dos cuentas usan `ADMIN_SEED_PASSWORD` del `.env`. Solo crea lo que falta: no sobrescribe nada.

Los seeds los corre el usuario, no Claude.

## 13. Orden de trabajo sugerido

Hecho:

- Modelos y enums; `config/`, `utils/`, `middleware/error.ts`, `middleware/reqValidation.ts`, `server.ts`.
- Seed (falta que el usuario lo corra contra Neon).
- Legal completo (`LegalService`, router, `ownerLegalAccepted`).
- **Admin completo:** auth del admin, mi cuenta, invitaciones (lista, crear, revocar) y empresas (alta con relaciones y logos, lista, detalle, suspender, reactivar).
- **Owner definido:** rutas, middlewares (`authOwner`, `companyApproved`) y controllers listos; los métodos del owner en `AuthService` y `OwnerService` tiran "pendiente de implementar" y cada uno dice qué debe hacer.
- Correos de auth con textos de Menda Studio (colores temporales).

Falta:

1. Analítica (Alejandro): rutas de `/api/company/analytics` y `/api/admin/companies/:companyId/analytics`, "Probar conexión" y "Ver conteo" ya están; lo que siga de su parte, en la sección 8.
2. Owner: registro por invitación, verificación, login, `me`, recuperación, cambio de correo, perfil, avatar y contraseña. Correo de invitación.
3. Admin pendiente (sección 7): editar datos de la empresa, marca, fuentes, contactos y secciones; agregar fuentes y `owner` a la lista de empresas y `owner` al detalle.
4. Owner: `GET /company/sources` (solo lectura).
5. Probar con dilae: eventos clave de GA4 en su sitio, GA4 y PostHog midiendo juntos un mes para comprobar que los contactos cuadren (hoy su dashboard marca 102 conversiones pero el embudo casi no muestra contactos, y "Chat" pesa mucho más: puede que se cuente abrir el chat como contacto).

## 14. Reglas específicas del proyecto para Claude

- No cambiar versiones de dependencias, activar `strict`, agregar orígenes de CORS ni frameworks sin preguntar. Preguntar antes de pasar a migraciones.
- No crear tablas de la fase 2 ni guardar analítica en la base.
- No leer ni imprimir el `.env`. No tocar la base directo: los seeds los corre el usuario.
- Los modelos ya escritos son la fuente de verdad del esquema; si hay que cambiarlos, preguntar y actualizar este archivo.
- Después de cada cambio: `pnpm exec tsc --noEmit -p .` y, si hay lógica pura, `pnpm test`. Actualizar este archivo con lo decidido.
- `--noEmit` no muestra los errores de declaraciones (TS4xxx, por `declaration: true`). Para verlos, compilar con salida a una carpeta temporal: `pnpm exec tsc -p . --outDir <carpeta temporal>`.

---

# PARTE 2 — Reglas de arquitectura (plantilla de backend)

## Stack (versiones fijas: no cambiar sin preguntar)

| Paquete | Versión | Para qué |
|---|---|---|
| Node.js + **pnpm** | pnpm ^11 | Gestor de paquetes. Nunca npm ni yarn |
| `typescript` | **6.0.3** (exacta) | Compilación (`tsc`) |
| `express` | ^5.3 | Servidor HTTP (Express 5: los errores de funciones `async` llegan solos al manejador) |
| `sequelize` + `sequelize-typescript` | ^6.37 / ^2.1 | ORM con modelos como clases y decoradores |
| `pg` + `pg-hstore` | ^8.23 / ^2.3 | PostgreSQL |
| `reflect-metadata` | ^0.2 | Metadatos de los decoradores (primer import de `src/index.ts`) |
| `express-validator` | ^7.3 | Validación de body, params y query |
| `express-rate-limit` | ^8.7 | Límite de peticiones por IP |
| `cookie-parser`, `cors` | ^1.4 / ^2.8 | Cookie de sesión y CORS con lista blanca |
| `jsonwebtoken`, `bcrypt` | ^9.0 / ^6.0 | Sesión (JWT) y contraseñas |
| `multer` + `sharp` | ^2.5 / ^0.35 | Subida de imágenes y conversión a WebP |
| `nodemailer` | ^10.6 | Correos |
| `node-cron` | ^4.6 | Tareas programadas |
| `morgan`, `colors`, `dotenv` | — | Logs en desarrollo, colores en consola y `.env` |

Desarrollo: `@swc-node/register` + `@swc/core` (ejecutan TypeScript con decoradores sin compilar), `nodemon`, `cross-env`, `jest` 30 + `@swc/jest` y los `@types/*` de cada paquete.

- **Nunca** `ts-node` ni `tsx`: `tsx` no soporta `emitDecoratorMetadata`, que Sequelize necesita.
- CommonJS (`"type": "commonjs"`).

### `package.json` (scripts)

```json
{
  "type": "commonjs",
  "main": "dist/index.js",
  "scripts": {
    "dev": "cross-env NODE_ENV=development nodemon --watch src --watch .env --ext ts,json --ignore src/uploads --exec \"node -r @swc-node/register src/index.ts\"",
    "build": "tsc",
    "start": "cross-env NODE_ENV=production node dist/index.js",
    "seed": "node -r @swc-node/register src/seeds/seed.ts",
    "test": "jest"
  }
}
```

### `tsconfig.json`

```json
{
    "compilerOptions": {
        "outDir": "./dist",
        "rootDir": "./src",
        "lib": ["esnext"],
        "target": "ESNext",
        "moduleResolution": "NodeNext",
        "module": "NodeNext",
        "strict": false,
        "strictNullChecks": true,
        "sourceMap": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "declaration": true,
        "experimentalDecorators": true,
        "emitDecoratorMetadata": true,
        "isolatedModules": true
    },
    "include": ["src/**/*.ts"],
    "exclude": ["src/**/*.test.ts"]
}
```

- `strict: false` con `strictNullChecks: true`: obliga a manejar `null`/`undefined` sin el resto del modo estricto. No activar `strict`.
- `experimentalDecorators` + `emitDecoratorMetadata`: obligatorios para `sequelize-typescript`.

### `.swcrc` (lo usan `pnpm dev`, el seed y Jest)

```json
{
    "jsc": {
        "parser": { "syntax": "typescript", "decorators": true },
        "transform": { "decoratorMetadata": true, "legacyDecorator": true },
        "target": "es2021"
    },
    "module": { "type": "commonjs" }
}
```

### `jest.config.js`

```js
/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    testMatch: ['**/*.test.ts'],
    transform: { '^.+\\.ts$': '@swc/jest' }
}
```

- Pruebas unitarias **solo de funciones puras** (cálculos, reglas de negocio), sin base de datos ni Express. Archivo junto a su servicio: `Calculo.service.test.ts`.
- `@swc/jest` no revisa tipos (eso lo hace `tsc`). Con TypeScript 6 cada archivo de prueba lleva `/// <reference types="jest" />` al inicio.

## Estructura de carpetas

```
src/
├── index.ts              import 'reflect-metadata' primero; levanta el servidor
├── server.ts             app de Express: middlewares globales, routers, errorHandler al final
├── config/               env.ts, db.ts, cors.ts, limiter.ts, nodemailer.ts
├── models/<dominio>/     clases de sequelize-typescript (se descubren por glob)
├── repositories/<dominio>/   única capa que toca los modelos
├── services/<dominio>/   lógica de negocio y transacciones
├── controllers/<dominio>/    leen req, llaman al service y responden
├── middleware/<dominio>/     validación, carga de recursos, auth
├── routes/<dominio>/     un router por recurso
├── types/
│   ├── <dominio>/        <entidad>.dtos.ts y <entidad>.types.ts
│   ├── enums/            <entidad>.enums.ts (common.enums.ts para los compartidos)
│   └── express/<dominio>/    Requests tipados (TRequestWith…)
├── emails/               plantillas y envíos de correo
├── jobs/                 tareas de node-cron (*.job.ts)
├── seeds/                seed de desarrollo
├── utils/                funciones sin estado (error.ts, jwt.ts, password.ts, token.ts, deleteFiles.ts)
└── uploads/              archivos subidos: companies/ (logos) y owners/ (avatares). Por ahora sí se sube al repo para compartir los archivos de prueba
```

- **Por dominio, nunca archivos sueltos:** cada capa repite las mismas subcarpetas de dominio (p. ej. `user/`, `company/`, `billing/`). `auth`, `catalog` y lo transversal pueden ir en la raíz de cada capa.
- Dentro de un dominio, si una capa tiene **dos o más** archivos de una misma entidad o tipo de cuenta, van en su subcarpeta; con uno solo, se queda suelto.
- No crear carpetas ni archivos antes de que se necesiten.

## Idioma

- **Código en inglés:** modelos, tablas, columnas, variables, funciones, archivos, rutas, enums y tipos.
- **Todo lo que ve el usuario en español** (mensajes de error, de validación, correos y respuestas).
- **Pocos comentarios:** solo separadores de sección (`// --- Admin ---`) y explicaciones de algo no evidente (una carrera, un bloqueo, una consulta compleja). La documentación va en el `CLAUDE.md`.

## Variables de entorno

- Archivo `.env` (no se sube). **Todo acceso se centraliza en `src/config/env.ts`**; ningún otro archivo lee `process.env`.

```ts
import dotenv from "dotenv";
dotenv.config();

export const DATABASE_URL = process.env.DATABASE_URL!
export const SECRET_KEY = process.env.SECRET_KEY!
export const FRONTEND_URL = process.env.FRONTEND_URL!
export const PORT = process.env.PORT!
export const UPLOADS_PATH = process.env.UPLOADS_PATH || 'src/uploads'
export const IS_DEV = process.env.NODE_ENV === "development"
export const IS_PROD = process.env.NODE_ENV === "production"
```

- `config/db.ts` lanza error al arrancar si falta `DATABASE_URL` y carga los modelos por glob: `models/**/*.ts` en desarrollo y `models/**/*.js` en producción.
- En desarrollo `db.sync({ alter: true })`; antes de producción se pasa a migraciones.

## Arquitectura por capas

```
routes → middlewares (auth + validación + carga de recursos) → controller → service → repository → modelo
```

### Routes (`routes/<dominio>/<Recurso>.routes.ts`)

- Un router por recurso, montado en `server.ts` bajo `/api/<recurso>`. Se organizan **por recurso, no por rol**.
- Los middlewares comunes a todo el router van en `router.use(...)` (auth, permisos generales), no repetidos en cada ruta.
- Las rutas de listados y rutas fijas (`/today`, `/summary`) van **antes** que las rutas con parámetro (`/:id`).
- Orden de los middlewares en cada ruta:
  1. Permisos de la ruta (p. ej. "puede escribir").
  2. Validadores: `validate…Param` → `validate…QueryParams` / `validate…Input`.
  3. `handleInputErrors`.
  4. `validate…Exists` (carga el recurso de la URL y revisa que pertenezca al usuario).
  5. Controller.

```ts
const router: Router = Router()

router.use(authUser)

router.get('/', validateGetItemsQueryParams, handleInputErrors, ItemController.getItems)

router.patch('/:itemId',
    canWrite,
    validateItemIdParam,
    validateUpdateItemInput,
    handleInputErrors,
    validateItemExists,
    ItemController.updateItem
)

export default router
```

### Controllers (`controllers/<dominio>/<Entidad>.controller.ts`)

- Clases con **métodos estáticos**. Leen de `req`, llaman a **un** método del service y arman la respuesta. Sin lógica de negocio ni acceso a la base.
- Todo dentro de `try/catch` con `next(error)`.
- Respuesta de éxito: `{ status: "success", message }` o `{ status: "success", ...data }`.
- **Los endpoints de creación no devuelven la entidad creada**, solo un mensaje y el dato mínimo que haga falta (p. ej. un token).
- Se pasa el **`req.body` completo** al service, tipado con su DTO (`CompanyService.updateCompany(req.company, req.body)`). El service lee los campos del DTO; nunca hace `Model.create(data)` con el body tal cual, sino campo por campo.

```ts
export class ItemController {

    static updateItem = async (req: TRequestWithItem<TItemParams, {}, TUpdateItemDto>, res: Response, next: NextFunction) => {
        try {
            await ItemService.updateItem(req.item, req.body)
            return res.status(200).json({ status: "success", message: "Datos actualizados" })
        } catch (error) {
            next(error)
        }
    }
}
```

### Services (`services/<dominio>/<Entidad>.service.ts`)

- Clases con métodos estáticos y **toda la lógica de negocio**. Lanzan `HttpError`.
- Manejan las transacciones con `commit` / `rollback` explícitos:

```ts
const t = await db.transaction()
try {
    // ...
    await t.commit()
} catch (error) {
    await t.rollback()
    if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe")
    throw error
}
```

- Un método que devuelve un valor de un modelo (`company.id`, etc.) lleva **tipo de retorno explícito** (`Promise<number>`): los tipos `CreationOptional<…>` de Sequelize no se pueden escribir en el `.d.ts` (error TS4050).
- Las funciones de apoyo que solo usa su clase llevan **`private static`**. Si otra clase la necesita, se le quita el `private`.
- Si algo falla después de subir un archivo, el service borra el archivo subido.
- **Lógica pura aparte:** los cálculos (fechas, montos, reglas) van en services sin base de datos ni Express, fáciles de probar con Jest.
- Dentro de una clase con métodos de varios roles, se agrupan por secciones (`// --- Admin ---`, `// --- Cliente ---`).

### Repositories (`repositories/<dominio>/<Entidad>.repository.ts`)

- Clases con métodos estáticos. **Única capa que toca los modelos.** Aceptan `transaction` opcional.
- Reciben filtros simples (`cursor`, `status`, `now`) y arman ellos el `where` con `Op`; el service nunca construye condiciones de Sequelize.
- Nombres:
  - `get<Algo>Query`: datos que **se devuelven al cliente**. Siempre con su tipo `T<Algo>Query` y `get({ plain: true })`, para que TypeScript solo ofrezca los campos que trae la consulta.
  - `find…`, `count…`, `create`, `update…`, `…ForUpdate`: consultas internas (validar, revisar duplicados, bloquear, cargar la entidad).
- **Modificar una entidad que ya tienes:** cambia sus campos y `entity.save({ transaction })` en el service. No hace falta un `update…` en el repo.
- El repo solo tiene `update…` cuando es **condicional** contra carreras (`WHERE status = 'pending'`, devuelve las filas afectadas: 0 → 409), **masivo**, o cuando no tienes la entidad.
- **Bloqueos** (`lock: transaction.LOCK.UPDATE`, métodos `…ForUpdate`): solo para proteger una regla que cuenta o revisa algo antes de insertar (límites, usar un token una sola vez). Para cambios de estado basta un `UPDATE` condicional.
- **Cuál usar:**
  - Cambiar de estado solo si sigue en el esperado → `UPDATE` condicional + filas afectadas.
  - Necesitas el valor actual (para la bitácora o para calcular sobre él) → `entity.reload({ transaction, lock })` dentro de una transacción.
  - Solo reemplazar campos, sin carrera → asignar + `save()`.
- Columnas: lista blanca `attributes: [...]` en lo que va al cliente y **siempre** en tablas de cuentas (para que una columna sensible nueva no se filtre); `exclude` solo para quitar llaves foráneas o `updatedAt` en consultas internas.
- Sin N+1: varias filas → una consulta con `where: { id: ids }` y un `Map`, nunca una consulta por fila.

```ts
export class ItemRepository {

    static async findById(id: Item['id']) {
        return Item.findByPk(id)
    }

    static async findByIdForUpdate(id: Item['id'], transaction: Transaction) {
        return Item.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE })
    }

    static async getItemQuery(id: Item['id']) {
        const item = await Item.findByPk(id, { attributes: ['id', 'name', 'price'] })
        return item?.get({ plain: true }) as TItemQuery | undefined
    }
}
```

### Models (`models/<dominio>/<Entidad>.ts`)

```ts
@Table({ tableName: 'Item' })
class Item extends Model<InferAttributes<Item>, InferCreationAttributes<Item, { omit: 'category' }>> {
    @Column({ primaryKey: true, autoIncrement: true, type: DataType.INTEGER })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({ type: DataType.STRING(120) })
    declare name: string

    @ForeignKey(() => Category)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER })
    declare categoryId: number

    @BelongsTo(() => Category, { foreignKey: 'categoryId', onDelete: 'RESTRICT', onUpdate: 'CASCADE' })
    declare category?: NonAttribute<Category>
}
export default Item
```

- `tableName` en singular y PascalCase. `id` siempre explícito como `CreationOptional<number>`.
- **Siempre un `DataType` explícito** en `@Column`. Restricciones con decoradores (`@AllowNull`, `@Unique`, `@Default`, `@Index`, `@ForeignKey`).
- `CreationOptional<...>` en toda columna con valor por defecto o que acepte `null`.
- Relaciones con `NonAttribute<...>` y listadas en el `omit` de `InferCreationAttributes`.
- `@BelongsTo` siempre con `foreignKey`, `onDelete` y `onUpdate: 'CASCADE'`. `onDelete: 'RESTRICT'` en catálogos y registros que no deben desaparecer; `'CASCADE'` en datos que solo existen por su padre (tokens).
- Dos relaciones al mismo modelo: `foreignKey` + `as` en cada una.
- **Enums** en `types/enums/<entidad>.enums.ts`, usados como `DataType.ENUM(...Object.values(MiEnum))`. Un ENUM único va como índice en `@Table({ indexes: [{ fields: [...], unique: true }] })`, nunca con `@Unique` (Sequelize genera SQL inválido al hacer `alter`).
- Para valores que pueden crecer sin migración (tipos de bitácora, llaves de configuración): `STRING` + enum de TypeScript.
- **Dinero en centavos** (`INTEGER`, sufijo `Cents`) y **duraciones en minutos** (`INTEGER`, sufijo `Minutes`). Nunca `FLOAT` ni `DECIMAL`.
- Fechas: instantes como `DATE` (timestamptz, en UTC); días sin hora como `DATEONLY`; horas del día como `TIME`.
- **IDs públicos:** en recursos que viajan en la URL, un `publicId` UUID (`@Unique`); el `id` numérico nunca se expone salvo en paneles internos.

### Índices

- Una columna: `@Index`. Compuestos (únicos o no): en `@Table({ indexes: [...] })`.
- `@Unique`, los únicos compuestos y la llave primaria ya crean índice: no duplicarlos.
- PostgreSQL **no** indexa llaves foráneas solas: toda FK usada en un `WHERE` necesita índice (propio o como primera columna de un compuesto).
- Un compuesto `(a, b)` sirve también para filtrar por `a`. No sobreindexar.
- Documentar en el `CLAUDE.md` una tabla con cada índice y la consulta que lo usa.

## Middlewares

Arrow functions con todo el cuerpo en `try/catch` y `next(error)`. Van por **entidad** (`middleware/<dominio>/<entidad>.ts`), no por rol.

### Validación: un validador por fuente (regla importante)

**Nunca** un mismo middleware valida varias fuentes. Cada fuente tiene el suyo:

| Fuente | Nombre | Ejemplo |
|---|---|---|
| `req.body` | `validate<Acción>Input` | `validateCreateItemInput` |
| `req.params` | `validate<Recurso>IdParam` / `validate<Campo>Param` | `validateItemIdParam` |
| `req.query` | `validate<Acción>QueryParams` | `validateGetItemsQueryParams` |

- Cada validador ejecuta cada campo con `await body(...).run(req)` (o `param`, `query`) y al final `next()`. **`handleInputErrors`** junta los errores y responde 400 `{ errors: [...] }` (y borra archivos subidos si hay).
- **Cada validador escribe sus campos completos**, aunque otro validador repita el mismo campo (correo, contraseña, token). No se extraen funciones ni constantes de campos compartidos (`validateEmailField`, etc.). Sí se permiten constantes para mensajes repetidos (`INVALID_RESET_MESSAGE`). Lo mismo en los cargadores de token: cada uno lleva su propia revisión, sin helpers.
- **Toda** validación lleva `.withMessage(...)` en español. Nunca el mensaje por defecto.
- Orden en cada campo:
  1. Sanitizadores de entrada (`trim()`).
  2. `notEmpty()` primero (u `optional()`).
  3. Longitud (`isLength`).
  4. Formato (`isEmail`, `isInt`, `isDate`, `isIn`, `matches`…).
  5. Sanitizadores de salida (`toLowerCase()`).
- `.bail()` después de cada validación que deje sin sentido las siguientes (un solo error por campo).

```ts
export const validateCreateItemInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('name').trim()
        .notEmpty().withMessage('El nombre es obligatorio').bail()
        .isLength({ max: 120 }).withMessage('Máximo 120 caracteres')
        .run(req)
    await body('price').trim()
        .notEmpty().withMessage('El precio es obligatorio').bail()
        .matches(/^\d+(\.\d{1,2})?$/).withMessage('Escribe el precio con máximo 2 decimales')
        .run(req)
    next()
}

export const validateItemIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param('itemId').isUUID(4).withMessage('El ID no es válido').run(req)
    next()
}
```

### Carga de recursos (`validate…Exists`)

- **Toda ruta con un recurso en la URL lleva su `validate…Exists`**, después de `handleInputErrors`: busca por `publicId` **y** por el dueño de la sesión (p. ej. `organizationId`), responde 404 si no existe o no es suyo, y deja la **entidad completa** en `req` (`req.item`).
- El service recibe la entidad o su `id` interno, nunca el parámetro de la URL.
- Las propiedades nuevas de `req` se declaran con `declare global { namespace Express { interface Request { item?: Item } } }` en el archivo del middleware, y los controllers usan un Request tipado de `types/express/<dominio>/`:

```ts
export interface TRequestWithItem<P = {}, ResB = unknown, ReqB = unknown, Q = {}> extends Request<P, ResB, ReqB, Q> {
    item: Item
}
```

- **Qué se guarda en `req`:** las **sesiones** (`req.user`) son consultas ligeras con solo los campos de sesión (tipo `…SessionQuery`); las **entidades** que cargan los middlewares (`req.company`, `req.invitation`…) son la instancia del modelo **base**: todas sus columnas (sin `attributes`), para que el service la modifique sin otra consulta, pero **sin relaciones** (sin `include`). Sirven para validar que existe (y que es del usuario) y para editarla. Si una acción necesita tablas relacionadas, el service las consulta con el `id` (`req.company.id`), para no traer todas las relaciones en cada petición.

### Auth y sesión

- Un JWT en cookie `httpOnly` (`Secure` en producción, `SameSite=Lax`); `maxAge` de la cookie = `expiresIn` del JWT (en `res.cookie` va en milisegundos). Sin refresh token salvo que el volumen lo justifique.
- El middleware lee el token de la cookie y, si no hay, de `Authorization: Bearer` (para una futura app móvil).
- **Un middleware por tipo de cuenta** (`authAdmin`, `authUser`…), cada uno con su tabla: busca la cuenta con una consulta ligera, revisa `tokenVersion` y que esté activa, y deja `req.<cuenta>`.
- `tokenVersion` en cada tabla de cuentas, incluido en el JWT: incrementarlo cierra todas las sesiones (cambio de contraseña, baja, suspensión).
- Login, registro y enlaces que se abren sin sesión van en `/api/auth`; lo que se hace con sesión va en el router de la cuenta.
- Tokens de un solo uso (verificar correo, recuperar contraseña): tabla por tipo de cuenta, solo se guarda el **hash**, con `expiresAt`, `usedAt` y `revokedAt` (generar uno nuevo revoca los anteriores del mismo tipo). Un enlace que abre un formulario tiene su `POST …/check`.
- Mensaje de login genérico ("Correo o contraseña incorrectos"); "olvidé mi contraseña" responde igual exista o no el correo.

## Errores (`utils/error.ts` + `middleware/error.ts`)

```ts
export class HttpError extends Error {
    statusCode: number
    code?: ErrorCode
    constructor(statusCode: number, message: string, code?: ErrorCode) {
        super(message)
        this.statusCode = statusCode
        this.code = code
    }
}
```

- Debajo del controller se lanza `new HttpError(status, mensaje, code?)`. El `errorHandler` global (registrado **al final** en `server.ts`):
  - borra los archivos subidos de la petición;
  - `MulterError` → 400 con mensaje en español;
  - `HttpError` → `{ status: "error", message }` + `code` si lo trae;
  - cualquier otro → `console.error` y 500 "Error interno del servidor".
- **`code` (enum `ErrorCode`) solo en errores de acceso**, cuando el frontend tiene que cambiar de pantalla (cuenta desactivada, suscripción vencida, aceptación legal pendiente…). Validación y negocio normal: solo mensaje.
- 400 = datos inválidos · 401 = sin sesión o sesión inválida · 403 = identificado sin permiso · 404 = no existe o no es suyo · 409 = conflicto o alguien se adelantó · 429 = rate limit · 500 = inesperado.
- Los errores de validación de `handleInputErrors` usan la forma `{ errors: [{ msg, path… }] }`.

## Convenciones transversales

- **Multiempresa / aislamiento:** todo cuelga del dueño de la sesión (p. ej. `organizationId`) y **toda** consulta filtra por él. Nunca sale de la URL.
- **Paginación por cursor:** traer `limit + 1`, responder `{ items, hasMore, nextCursor, totalCount? }`. Los listados siempre acotados por cursor o rango de fechas.
- **Idempotencia:** repetir la misma petición nunca cambia el resultado. Acciones sí/no sin bitácora → 200 "ya estaba así"; cambios de estado con datos o bitácora → 409.
- **Bitácora** (si el proyecto la lleva): solo inserción, en la **misma transacción** que el cambio, con valor anterior y nuevo solo de los campos que cambiaron, autor (`actorType` + `actorId`) y motivo.
- **Registros inmutables** donde aplique: las correcciones crean filas nuevas; nada se borra.
- **Reglas como datos:** cifras de negocio y configuración en tablas (cargadas por seed), no en el código. Lo que se lee en cada petición se cachea en memoria y se recarga cada 10 minutos (se guarda la promesa para que varias peticiones esperen la misma consulta).
- **Dinero:** el cliente lo manda como texto (`"1234.56"`) y el backend lo convierte a centavos sin pasar por `float`. Un solo helper de redondeo, aplicado una vez al final de cada cálculo.
- **Fechas:** el servidor corre en UTC; los instantes se guardan en UTC y "hoy" se calcula en la zona horaria del usuario o la organización.
- **Un DTO por acción** (`TCreateCompanyDto`, `TUpdateCompanyDto`), aunque compartan campos: crear y editar suelen tener alcances distintos.
- **Tipos:** `types/<dominio>/<entidad>.dtos.ts` (solo lo que manda el cliente: `T<Acción>Dto`, `T<Recurso>Params`, `T<Acción>QueryParams`) y `<entidad>.types.ts` (formas internas, resultados `…Query`, respuestas). Los tipos de services, controllers y repositories van siempre en `types/`, aunque los use un solo archivo. Prefijo `T`.
- **Nombres:** el controller y el service dicen **qué hacen**, no quién los llama (`approveOrder`, no `adminApproveOrder`). Sufijo `ForAdmin` / `ForUser` solo cuando la **misma lectura** existe para varios actores con distinta forma (`getOrderForAdmin` / `getOrderForUser`), y el mismo sufijo en controller, service, repo y tipo.
- **Rutas:** singular = la cuenta de quien tiene la sesión (`/api/user`); plural = lo que gestiona (`/api/users`).
- **Archivos:** multer + sharp (`convertToWebP`): se revisa que sea una imagen real con `sharp().metadata()` (el mimetype se puede falsificar). Si la transacción falla, el `catch` del servicio llama a `deleteAllUploadedFiles(files)` después del `rollback` (convención: aunque el `errorHandler` también los borra, el servicio limpia lo suyo); al reemplazar, se borra el anterior.

## Rate limit (`config/limiter.ts`)

Todos responden 429 `{ message, code: 'RATE_LIMIT_EXCEEDED' }`, con límites más altos en desarrollo:

| Limiter | Dónde | Producción |
|---|---|---|
| `generalLimiter` | toda la API (`server.use('/api', …)`) | 300 / min |
| `loginLimiter` | login del owner | 20 / 15 min, solo fallidas (`skipSuccessfulRequests`) |
| `adminLoginLimiter` | login del admin | 5 / 15 min, solo fallidas |
| `accountLimiter` | registro, recuperar contraseña, enlaces con token | 10 / 15 min |

- Detrás de Nginx: `server.set('trust proxy', 'loopback')` para que `req.ip` sea la del visitante. Sin eso todos comparten la IP del proxy.
- Store en memoria: una sola instancia del proceso (PM2 modo fork).

## `server.ts` (orden)

1. `trust proxy`, `cookieParser()`.
2. `connectDB()` y los jobs (cada uno con su función `schedule…`, `noOverlap: true` y su propio `try/catch`).
3. `express.json()`, `cors(corsOptions)` (lista blanca de un solo origen, `FRONTEND_URL`, `credentials: true`), `morgan('dev')` solo en desarrollo.
4. Archivos estáticos de `uploads`.
5. `generalLimiter` y los routers bajo `/api/...`.
6. `errorHandler` al final.

## Despliegue

- Express escucha solo en `127.0.0.1`; Nginx es la única puerta (HTTPS) y manda `/api/...` a Express y el resto al frontend, en el **mismo dominio** (la cookie se comparte).
- PostgreSQL solo en `127.0.0.1`. Firewall: SSH y 80/443.
- PM2 (o Docker Compose) para reinicio automático. Respaldo diario con `pg_dump` fuera del servidor.

---

# APÉNDICE — Índices y borrado de la base

## Índices (cada uno con la consulta que lo usa)

| Tabla | Índice | Consulta que lo usa |
|---|---|---|
| Admin | `email` único | Login del admin |
| AdminToken | `tokenHash` único | Abrir el enlace de recuperación |
| AdminToken | (`adminId`, `type`) | Revocar los tokens anteriores al generar uno nuevo |
| Owner | `email` único | Login, olvidé mi contraseña |
| Owner | `companyId` | Listar los usuarios de una empresa |
| OwnerToken | `tokenHash` único | Abrir el enlace de activación o recuperación |
| OwnerToken | (`ownerId`, `type`) | Revocar los tokens anteriores del mismo tipo |
| Company | `domain` único | Evitar dar de alta dos veces el mismo sitio |
| CompanyBranding | `companyId` único | Branding de una empresa; una sola por empresa |
| DataSource | (`companyId`, `type`) único | Las fuentes de una empresa; una sola por tipo |
| ConversionDefinition | (`companyId`, `channel`) único | Qué cuenta como contacto; un solo canal por empresa |
| SiteSection | (`companyId`, `pathPrefix`) único | Secciones de una empresa; sin prefijos repetidos |
| Invitation | `tokenHash` único | Abrir el enlace de la invitación (`check` y `register`) |
| TermsOfService | `version` único | Evitar versiones repetidas |
| TermsOfService | `publishedAt` | Buscar la versión vigente (`LegalService`) |
| PrivacyNotice | `version` único | Evitar versiones repetidas |
| PrivacyNotice | `publishedAt` | Buscar la versión vigente (`LegalService`) |

## Borrado

- `Owner.companyId`, `Owner.privacyNoticeId` y `Owner.termsOfServiceId`: `RESTRICT`. No se borra una empresa con usuarios ni un documento legal ya aceptado.
- `Invitation.companyId` e `Invitation.createdById`: `RESTRICT`. No se borra una empresa con invitaciones ni un admin que las creó.
- Tokens, `CompanyBranding`, `DataSource`, `ConversionDefinition` y `SiteSection`: `CASCADE`. Solo existen por su padre.

