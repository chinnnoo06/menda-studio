import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { HttpError } from "../utils/error";
import { hashToken } from "../utils/token";
import AdminToken from "../models/user/admin/AdminToken";
import OwnerToken from "../models/user/owner/OwnerToken";
import { AdminTokenRepository } from "../repositories/user/admin/AdminToken.repository";
import { OwnerTokenRepository } from "../repositories/user/owner/OwnerToken.repository";
import { AdminTokenType } from "../types/enums/admin.enums";
import { OwnerTokenType } from "../types/enums/owner.enums";

declare global {
    namespace Express {
        interface Request {
            adminToken?: AdminToken
            ownerToken?: OwnerToken
        }
    }
}

const INVALID_INVITATION_MESSAGE = "El enlace de invitación no es válido o ya expiró"
const INVALID_VERIFICATION_MESSAGE = "El enlace de verificación no es válido o ya expiró"
const INVALID_RESET_MESSAGE = "El enlace para restablecer tu contraseña no es válido o ya expiró"
const INVALID_EMAIL_CHANGE_MESSAGE = "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil."

// --- Comunes ---

export const validateLoginInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").run(req)
    next()
}

export const validateForgotPasswordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    next()
}

export const validateResetPasswordCheckInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_RESET_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_RESET_MESSAGE).bail().isHexadecimal().withMessage(INVALID_RESET_MESSAGE).run(req)
    next()
}

export const validateResetPasswordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_RESET_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_RESET_MESSAGE).bail().isHexadecimal().withMessage(INVALID_RESET_MESSAGE).run(req)
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    next()
}

export const validateConfirmEmailChangeInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_EMAIL_CHANGE_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_EMAIL_CHANGE_MESSAGE).bail().isHexadecimal().withMessage(INVALID_EMAIL_CHANGE_MESSAGE).run(req)
    next()
}

// --- Admin ---

export const validateRegisterAdminInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("name").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    await body("password").notEmpty().withMessage('La contraseña es obligatoria').bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    next()
}

export const validateAdminResetPasswordToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const adminToken = await AdminTokenRepository.findByHash(hashToken(req.body.token), AdminTokenType.PASSWORD_RESET)

        if (!adminToken || adminToken.revokedAt || adminToken.usedAt || adminToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_RESET_MESSAGE)
        }

        req.adminToken = adminToken
        next()
    } catch (error) {
        next(error)
    }
}

export const validateAdminEmailChangeToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const adminToken = await AdminTokenRepository.findByHash(hashToken(req.body.token), AdminTokenType.EMAIL_CHANGE)

        if (!adminToken || adminToken.revokedAt || adminToken.usedAt || adminToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_EMAIL_CHANGE_MESSAGE)
        }

        req.adminToken = adminToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Owner: registro por invitación ---

export const validateRegisterOwnerInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_INVITATION_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_INVITATION_MESSAGE).bail().isHexadecimal().withMessage(INVALID_INVITATION_MESSAGE).run(req)
    await body("fullName").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body("email").trim().notEmpty().withMessage("El correo electrónico es obligatorio").bail().isLength({ max: 160 }).withMessage("Máximo 160 caracteres").bail().isEmail().withMessage("El correo electrónico no es válido").toLowerCase().run(req)
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)

    await body("acceptLegal")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar el aviso de privacidad y los términos")
        .bail()
        .toBoolean()
        .run(req)

    next()
}

// --- Owner: verificación de correo ---

export const validateVerifyEmailInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_VERIFICATION_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_VERIFICATION_MESSAGE).bail().isHexadecimal().withMessage(INVALID_VERIFICATION_MESSAGE).run(req)
    next()
}

export const validateResendVerifyEmailInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    next()
}

export const validateOwnerVerifyEmailToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.EMAIL_VERIFICATION)

        if (!ownerToken || ownerToken.revokedAt) throw new HttpError(400, INVALID_VERIFICATION_MESSAGE)

        // Ya usado: pasa (doble clic, o el antivirus del correo lo abrió antes); el service
        // responde "ya estaba confirmado". Si no se ha usado, debe seguir vigente.
        if (!ownerToken.usedAt && ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_VERIFICATION_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Owner: recuperación de contraseña ---

export const validateOwnerResetPasswordToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.PASSWORD_RESET)

        if (!ownerToken || ownerToken.revokedAt || ownerToken.usedAt || ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_RESET_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Owner: confirmación del cambio de correo ---

export const validateOwnerEmailChangeToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.EMAIL_CHANGE)

        if (!ownerToken || ownerToken.revokedAt || ownerToken.usedAt || ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_EMAIL_CHANGE_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}
