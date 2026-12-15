import type { NextFunction, Request, Response } from "express"
import { LegalService } from "../services/Legal.service"
import { TAcceptLegalDto } from "../types/legal/legal.dtos"
import { TRequestWithOwner } from "../types/express/user/owner/owner"

export class LegalController {

    static acceptLegal = async (req: TRequestWithOwner<{}, {}, TAcceptLegalDto>, res: Response, next: NextFunction) => {
        try {
            await LegalService.acceptLegal(req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Gracias. Ya puedes continuar."
            })
        } catch (error) {
            next(error)
        }
    }

    // --- Lectura pública ---

    static getCurrentPrivacyNotice = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const privacyNotice = await LegalService.getCurrentPrivacyNotice()

            return res.status(200).json({ status: "success", privacyNotice })
        } catch (error) {
            next(error)
        }
    }

    static getCurrentTermsOfService = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const termsOfService = await LegalService.getCurrentTermsOfService()

            return res.status(200).json({ status: "success", termsOfService })
        } catch (error) {
            next(error)
        }
    }

}
