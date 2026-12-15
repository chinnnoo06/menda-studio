import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { HttpError } from "../../utils/error";
import { InvitationRepository } from "../../repositories/company/Invitation.repository";
import Invitation from "../../models/company/Invitation";
import { InvitationStatus } from "../../types/enums/invitation.enums";
import { hashToken } from "../../utils/token";

declare global {
    namespace Express {
        interface Request {
            invitation?: Invitation
        }
    }
}

export const validateCreateInvitationInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("companyId").notEmpty().withMessage("La empresa es obligatoria").bail().isInt({ min: 1 }).withMessage("La empresa no es válida").toInt().run(req)
    await body("recipientNote").optional().trim().isLength({ max: 120 }).withMessage("La nota no puede pasar de 120 caracteres").run(req)
    next()
}

export const validateInvitationIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("invitationId").isInt({ min: 1 }).withMessage("El ID de la invitación no es válido").run(req)
    next()
}

export const validateGetInvitationsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('status').optional().isString().withMessage('Estado inválido').bail().isIn(Object.values(InvitationStatus)).withMessage('Estado inválido').run(req)
    next()
}

const INVALID_INVITATION_MESSAGE = "El enlace de invitación no es válido o ya expiró"

export const validateInvitationTokenInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_INVITATION_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_INVITATION_MESSAGE).bail().isHexadecimal().withMessage(INVALID_INVITATION_MESSAGE).run(req)
    next()
}

export const validateInvitationToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const invitation = await InvitationRepository.findPendingByTokenHash(hashToken(req.body.token), new Date())

        if (!invitation) throw new HttpError(400, INVALID_INVITATION_MESSAGE)

        req.invitation = invitation
        next()
    } catch (error) {
        next(error)
    }
}

export const validateInvitationExists = async (req: Request<{ invitationId: string }>, res: Response, next: NextFunction) => {
    try {
        const invitation = await InvitationRepository.findById(+req.params.invitationId)

        if (!invitation) throw new HttpError(404, "Invitación no encontrada")

        req.invitation = invitation
        next()
    } catch (error) {
        next(error)
    }
}
