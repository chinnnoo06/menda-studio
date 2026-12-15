import { Request, Response, NextFunction } from "express";
import { param } from "express-validator";
import { HttpError } from "../../utils/error";
import { ConversionDefinitionRepository } from "../../repositories/company/ConversionDefinition.repository";
import ConversionDefinition from "../../models/company/ConversionDefinition";
import { TRequestWithCompany } from "../../types/express/company/company";

declare global {
    namespace Express {
        interface Request {
            conversion?: ConversionDefinition
        }
    }
}

export const validateConversionIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("conversionId").isInt({ min: 1 }).withMessage("El ID del contacto no es válido").run(req)
    next()
}

export const validateConversionExists = async (req: TRequestWithCompany<{ conversionId: string }>, res: Response, next: NextFunction) => {
    try {
        const conversion = await ConversionDefinitionRepository.findByIdAndCompany(+req.params.conversionId, req.company.id)

        if (!conversion) throw new HttpError(404, "Contacto no encontrado")

        req.conversion = conversion
        next()
    } catch (error) {
        next(error)
    }
}
