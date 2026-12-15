import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { HttpError } from "../utils/error";
import { ErrorCode } from "../types/enums/error.enums";
import { LegalService } from "../services/Legal.service";
import { TRequestWithOwner } from "../types/express/user/owner/owner";

export const ownerLegalAccepted = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
    try {
        if (await LegalService.hasPendingLegal(req.owner)) {
            throw new HttpError(403, "Actualizamos nuestro aviso de privacidad y nuestros términos. Revísalos y acéptalos para continuar.", ErrorCode.LEGAL_ACCEPTANCE_REQUIRED)
        }
        next()
    } catch (error) {
        next(error)
    }
}

export const validateAcceptLegalInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("acceptLegal")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar para continuar")
        .run(req)
    next()
}
