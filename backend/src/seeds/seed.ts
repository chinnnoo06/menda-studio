// Seed de desarrollo: el admin de Menda, una versión genérica del aviso de privacidad y de los
// términos, la empresa dilae.com.mx con su configuración (marca, fuentes de datos, contactos y
// secciones) y su Owner ya verificado y con el legal aceptado.
// Uso: pnpm seed. Solo desarrollo: no corre en producción.
// Se puede correr varias veces: lo que ya existe no se toca (ni la contraseña de una cuenta ni un
// documento publicado, que es inmutable); solo se crea lo que falte.
import db from '../config/db'
import { ADMIN_SEED_PASSWORD, IS_PROD } from '../config/env'
import Admin from '../models/user/admin/Admin'
import Owner from '../models/user/owner/Owner'
import PrivacyNotice from '../models/legal/PrivacyNotice'
import TermsOfService from '../models/legal/TermsOfService'
import Company from '../models/company/Company'
import CompanyBranding from '../models/company/CompanyBranding'
import DataSource from '../models/company/DataSource'
import ConversionDefinition from '../models/company/ConversionDefinition'
import SiteSection from '../models/company/SiteSection'
import { CompanyPlan } from '../types/enums/company/company.enums'
import { DataSourceStatus, DataSourceType } from '../types/enums/company/dataSource.enums'
import { ConversionChannel, ConversionSource } from '../types/enums/company/conversionDefinition.enums'
import { hashPassword } from '../utils/password'

// --- Administrador ---

// La contraseña inicial sale de ADMIN_SEED_PASSWORD (.env)
const admin = { name: 'Francisco Gabriel Inda Lomeli', email: 'inda5054@gmail.com' }

// --- Documentos legales ---

// Genéricos. Se reemplazan con los reales publicando una versión nueva (la vigente es la de
// publishedAt más reciente), nunca editando estos
const LEGAL_VERSION = '1.0'
const LEGAL_PUBLISHED_AT = new Date('2026-01-01T00:00:00Z')

const privacyNotice = `# Aviso de privacidad

Menda Studio es responsable del tratamiento de los datos personales que nos proporcionas al usar el panel.

## Datos que recabamos

- Nombre completo y correo electrónico.
- Datos de la empresa: nombre y dominio de su sitio web.
- Registros de acceso al panel (fecha y hora del último acceso).

## Para qué los usamos

- Crear y administrar tu cuenta.
- Mostrarte la información de tu sitio web en el panel.
- Enviarte correos de la cuenta: verificación, cambio de contraseña y cambio de correo.

No vendemos ni compartimos tus datos con terceros, salvo los proveedores necesarios para dar el servicio o cuando la ley lo exija.

## Tus derechos

Puedes pedir el acceso, la corrección o la eliminación de tus datos, u oponerte a su uso, escribiendo a Menda Studio.

## Cambios a este aviso

Si este aviso cambia, publicaremos una versión nueva y te pediremos aceptarla al entrar al panel.`

const termsOfService = `# Términos y condiciones

Al usar el panel de Menda Studio aceptas estos términos.

1. **El servicio.** El panel muestra información de tu sitio web obtenida de las herramientas de analítica que Menda configura para tu empresa. Las cifras son aproximadas y dependen de esas herramientas.
2. **Tu cuenta.** Eres responsable de mantener segura tu contraseña y del uso que se haga de tu cuenta.
3. **Uso permitido.** No puedes usar el panel para fines ilícitos ni intentar acceder a información de otras empresas.
4. **Suspensión.** Menda puede suspender el acceso de una empresa por falta de pago o por mal uso del servicio.
5. **Cambios.** Si estos términos cambian, publicaremos una versión nueva y te pediremos aceptarla al entrar al panel.`

// --- Empresa de prueba: dilae.com.mx ---

const company = {
    name: 'Dilae',
    domain: 'dilae.com.mx',
    plan: CompanyPlan.PANEL,
    hasBlog: false
}

// Sin logos: se suben desde el panel de admin. Colores por defecto del modelo
const branding = {
    primaryColor: '#1F2937',
    secondaryColor: '#6B7280',
    accentColor: '#2563EB'
}

// Una fuente por tipo, apagada. Los identificadores son de ejemplo: se cambian por los reales
// desde el panel de admin cuando se conecte cada fuente
const dataSources: { type: DataSourceType, identifier: string }[] = [
    { type: DataSourceType.GA4, identifier: 'properties/000000000' },
    { type: DataSourceType.GSC, identifier: 'sc-domain:dilae.com.mx' },
    { type: DataSourceType.POSTHOG, identifier: '00000' }
]

// Cada contacto es un evento clave de GA4. Abrir el chat no cuenta: solo enviar el primer mensaje
const conversionDefinitions: { channel: ConversionChannel, label: string, source: ConversionSource, rule: string }[] = [
    { channel: ConversionChannel.WHATSAPP, label: 'WhatsApp', source: ConversionSource.GA4, rule: 'contacto_whatsapp' },
    { channel: ConversionChannel.PHONE, label: 'Llamada', source: ConversionSource.GA4, rule: 'contacto_telefono' },
    { channel: ConversionChannel.EMAIL, label: 'Correo', source: ConversionSource.GA4, rule: 'contacto_correo' },
    { channel: ConversionChannel.FORM, label: 'Formulario', source: ConversionSource.GA4, rule: 'contacto_formulario' },
    { channel: ConversionChannel.CHAT, label: 'Chat', source: ConversionSource.GA4, rule: 'contacto_chat' }
]

// Secciones de ejemplo; `countsAsInterest` marca el paso "vieron productos o servicios" del embudo
const siteSections: { name: string, pathPrefix: string, sortOrder: number, countsAsInterest: boolean }[] = [
    { name: 'Inicio', pathPrefix: '/', sortOrder: 0, countsAsInterest: false },
    { name: 'Productos', pathPrefix: '/productos', sortOrder: 1, countsAsInterest: true },
    { name: 'Servicios', pathPrefix: '/servicios', sortOrder: 2, countsAsInterest: true },
    { name: 'Nosotros', pathPrefix: '/nosotros', sortOrder: 3, countsAsInterest: false },
    { name: 'Contacto', pathPrefix: '/contacto', sortOrder: 4, countsAsInterest: false }
]

// Dueño de dilae para probar el panel. Misma contraseña que el admin (ADMIN_SEED_PASSWORD)
const owner = { fullName: 'Dueño Dilae', email: 'dueno@dilae.com.mx' }

async function seed() {
    if (IS_PROD) {
        throw new Error('El seed no se corre en producción')
    }

    if (!ADMIN_SEED_PASSWORD || ADMIN_SEED_PASSWORD.length < 8) {
        throw new Error('Falta ADMIN_SEED_PASSWORD en el .env (mínimo 8 caracteres)')
    }

    await db.authenticate()

    // Igual que el servidor en desarrollo: crea las tablas que falten y agrega las columnas nuevas,
    // para que el seed funcione aunque no se haya levantado el servidor después de cambiar un modelo
    await db.sync({ alter: true })

    const password = await hashPassword(ADMIN_SEED_PASSWORD)

    const created: string[] = []

    await db.transaction(async (transaction) => {
        // Admin
        const existingAdmin = await Admin.findOne({ where: { email: admin.email }, transaction })
        if (!existingAdmin) {
            await Admin.create({ ...admin, password }, { transaction })
            created.push('admin')
        }

        // Legal
        let notice = await PrivacyNotice.findOne({ where: { version: LEGAL_VERSION }, transaction })
        if (!notice) {
            notice = await PrivacyNotice.create({ version: LEGAL_VERSION, content: privacyNotice, publishedAt: LEGAL_PUBLISHED_AT }, { transaction })
            created.push(`aviso de privacidad ${LEGAL_VERSION}`)
        }

        let terms = await TermsOfService.findOne({ where: { version: LEGAL_VERSION }, transaction })
        if (!terms) {
            terms = await TermsOfService.create({ version: LEGAL_VERSION, content: termsOfService, publishedAt: LEGAL_PUBLISHED_AT }, { transaction })
            created.push(`términos ${LEGAL_VERSION}`)
        }

        // Empresa
        let dilae = await Company.findOne({ where: { domain: company.domain }, transaction })
        if (!dilae) {
            dilae = await Company.create(company, { transaction })
            created.push(`empresa ${company.domain}`)
        }

        const companyId = dilae.id

        const existingBranding = await CompanyBranding.findOne({ where: { companyId }, transaction })
        if (!existingBranding) {
            await CompanyBranding.create({ ...branding, companyId }, { transaction })
            created.push('marca')
        }

        for (const data of dataSources) {
            const source = await DataSource.findOne({ where: { companyId, type: data.type }, transaction })
            if (!source) {
                await DataSource.create({ ...data, companyId, status: DataSourceStatus.OFF }, { transaction })
                created.push(`fuente ${data.type}`)
            }
        }

        for (const data of conversionDefinitions) {
            const conversion = await ConversionDefinition.findOne({ where: { companyId, channel: data.channel }, transaction })
            if (!conversion) {
                await ConversionDefinition.create({ ...data, companyId }, { transaction })
                created.push(`contacto ${data.channel}`)
            }
        }

        for (const data of siteSections) {
            const section = await SiteSection.findOne({ where: { companyId, pathPrefix: data.pathPrefix }, transaction })
            if (!section) {
                await SiteSection.create({ ...data, companyId }, { transaction })
                created.push(`sección ${data.pathPrefix}`)
            }
        }

        // Owner
        const existingOwner = await Owner.findOne({ where: { email: owner.email }, transaction })
        if (!existingOwner) {
            const acceptedAt = new Date()

            await Owner.create({
                ...owner,
                companyId,
                password,
                isVerified: true,
                privacyNoticeId: notice.id,
                privacyAcceptedAt: acceptedAt,
                termsOfServiceId: terms.id,
                termsAcceptedAt: acceptedAt
            }, { transaction })
            created.push(`owner ${owner.email}`)
        }
    })

    console.log(created.length
        ? `Seed listo. Se creó: ${created.join(', ')}.`
        : 'Seed listo. Ya existía todo, no se creó nada.')
}

seed()
    .then(() => db.close())
    .catch(async (error) => {
        console.error('Error al correr el seed:', error)
        await db.close()
        process.exit(1)
    })
