import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { HttpError } from "../../utils/error";
import { CompanyPlan } from "../../types/enums/company/company.enums";
import { ConversionChannel, ConversionSource } from "../../types/enums/company/conversionDefinition.enums";
import { DataSourceType } from "../../types/enums/company/dataSource.enums";
import { ErrorCode } from "../../types/enums/error.enums";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import Company from "../../models/company/Company";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";

declare global {
    namespace Express {
        interface Request {
            company?: Company
        }
    }
}

// --- Admin ---

export const validateGetCompaniesQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('isSuspended').optional().isIn(['true', 'false']).withMessage('Filtro de suspensión no válido').run(req)
    next()
}

export const validateCreateCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("name").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body("domain").trim().notEmpty().withMessage("El dominio es obligatorio").bail().isLength({ max: 255 }).withMessage("El dominio no puede pasar de 255 caracteres").bail().isFQDN().withMessage("Escribe el dominio sin https:// ni rutas, por ejemplo dilae.com.mx").toLowerCase().run(req)
    await body("plan").notEmpty().withMessage("El plan es obligatorio").bail().isIn(Object.values(CompanyPlan)).withMessage("El plan no es válido").run(req)
    await body("hasBlog").isBoolean({ strict: true }).withMessage("Indica si la empresa tiene blog").run(req)

    await body("branding").optional().isObject().withMessage("La marca no es válida").run(req)
    await body("branding.primaryColor").optional().trim().matches(/^#[0-9A-Fa-f]{6}$/).withMessage("El color principal debe tener el formato #RRGGBB").toUpperCase().run(req)
    await body("branding.secondaryColor").optional().trim().matches(/^#[0-9A-Fa-f]{6}$/).withMessage("El color secundario debe tener el formato #RRGGBB").toUpperCase().run(req)
    await body("branding.accentColor").optional().trim().matches(/^#[0-9A-Fa-f]{6}$/).withMessage("El color de acento debe tener el formato #RRGGBB").toUpperCase().run(req)

    await body("dataSources").optional().isArray().withMessage("Las fuentes no son válidas").bail()
        .custom((items: { type?: string }[]) => new Set(items.map(item => item.type)).size === items.length).withMessage("No repitas el tipo de fuente").run(req)
    await body("dataSources.*.type").notEmpty().withMessage("El tipo de fuente es obligatorio").bail().isIn(Object.values(DataSourceType)).withMessage("El tipo de fuente no es válido").run(req)
    await body("dataSources.*.identifier").trim().notEmpty().withMessage("El identificador de la fuente es obligatorio").bail().isLength({ max: 255 }).withMessage("El identificador no puede pasar de 255 caracteres").run(req)

    await body("conversionDefinitions").optional().isArray().withMessage("Los contactos no son válidos").bail()
        .custom((items: { channel?: string }[]) => new Set(items.map(item => item.channel)).size === items.length).withMessage("No repitas el canal de contacto").run(req)
    await body("conversionDefinitions.*.channel").notEmpty().withMessage("El canal es obligatorio").bail().isIn(Object.values(ConversionChannel)).withMessage("El canal no es válido").run(req)
    await body("conversionDefinitions.*.label").trim().notEmpty().withMessage("El nombre del contacto es obligatorio").bail().isLength({ max: 60 }).withMessage("El nombre no puede pasar de 60 caracteres").run(req)
    await body("conversionDefinitions.*.source").optional().isIn(Object.values(ConversionSource)).withMessage("La fuente del contacto no es válida").run(req)
    await body("conversionDefinitions.*.rule").trim().notEmpty().withMessage("La regla es obligatoria").bail().isLength({ max: 500 }).withMessage("La regla no puede pasar de 500 caracteres").run(req)
    await body("conversionDefinitions.*.isActive").optional().isBoolean({ strict: true }).withMessage("Indica si el contacto está activo").run(req)

    await body("siteSections").optional().isArray().withMessage("Las secciones no son válidas").bail()
        .custom((items: { pathPrefix?: string }[]) => new Set(items.map(item => item.pathPrefix)).size === items.length).withMessage("No repitas la ruta de una sección").run(req)
    await body("siteSections.*.name").trim().notEmpty().withMessage("El nombre de la sección es obligatorio").bail().isLength({ max: 60 }).withMessage("El nombre no puede pasar de 60 caracteres").run(req)
    await body("siteSections.*.pathPrefix").trim().notEmpty().withMessage("La ruta de la sección es obligatoria").bail().isLength({ max: 120 }).withMessage("La ruta no puede pasar de 120 caracteres").bail().matches(/^\//).withMessage("La ruta debe empezar con /, por ejemplo /productos").run(req)
    await body("siteSections.*.sortOrder").optional().isInt({ min: 0 }).withMessage("El orden no es válido").toInt().run(req)
    await body("siteSections.*.countsAsInterest").optional().isBoolean({ strict: true }).withMessage("Indica si la sección cuenta como interés").run(req)

    next()
}

export const validateSuspendCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim().notEmpty().withMessage("El motivo de la suspensión es obligatorio").bail().isLength({ max: 1000 }).withMessage("El motivo no puede pasar de 1000 caracteres").run(req)
    next()
}

export const validateCompanyIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("companyId").isInt({ min: 1 }).withMessage("El ID de la empresa no es válido").run(req)
    next()
}

export const validateCompanyExists = async (req: Request<{ companyId: string }>, res: Response, next: NextFunction) => {
    try {
        const company = await CompanyRepository.findById(+req.params.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        req.company = company
        next()
    } catch (error) {
        next(error)
    }
}

// --- Owner ---

export const companyApproved = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
    try {
        const company = await CompanyRepository.findById(req.owner.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        if (company.isSuspended) {
            throw new HttpError(403, "Tu empresa está suspendida. Habla con Menda para reactivarla.", ErrorCode.COMPANY_SUSPENDED)
        }

        req.company = company
        next()
    } catch (error) {
        next(error)
    }
}
