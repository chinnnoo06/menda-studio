import type { NextFunction, Request, Response } from "express"
import { TForgotPasswordDto, TLoginDto, TRegisterAdminDto, TRegisterOwnerDto, TResendVerifyEmailDto, TResetPasswordDto, TVerifyEmailDto, TConfirmEmailChangeDto } from "../types/auth/auth.dtos";
import { AuthService } from "../services/Auth.service";
import { SESSION_COOKIE, getClearSessionCookieOptions, getSessionCookieOptions } from "../utils/jwt";
import { AccountType } from "../types/enums/user.enums";
import { TRequestWithInvitation } from "../types/express/company/invitation";
import { TRequestWithOwnerToken } from "../types/express/user/owner/ownerToken";
import { TRequestWithAdmin } from "../types/express/user/admin/admin";
import { TRequestWithOwner } from "../types/express/user/owner/owner";
import { TRequestWithAdminToken } from "../types/express/user/admin/adminToken";

export class AuthController {

    static registerAdmin = async (req: Request<{}, {}, TRegisterAdminDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.registerAdmin(req.body)

            return res.status(201).json({
                status: "success",
                message: "Administrador registrado"
            });
        } catch (error) {
            next(error)
        }
    }

    static loginAdmin = async (req: Request<{}, {}, TLoginDto>, res: Response, next: NextFunction) => {
        try {
            const token = await AuthService.loginAdmin(req.body)

            res.cookie(SESSION_COOKIE, token, getSessionCookieOptions(AccountType.ADMIN));

            return res.status(200).json({
                status: "success",
                message: "Sesión iniciada"
            });
        } catch (error) {
            next(error)
        }
    }

    static forgotAdminPassword = async (req: Request<{}, {}, TForgotPasswordDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.forgotAdminPassword(req.body)

            return res.status(200).json({
                status: "success",
                message: "Si tu correo está vinculado a una cuenta, te enviamos un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam."
            });
        } catch (error) {
            next(error)
        }
    }

    static resetAdminPassword = async (req: TRequestWithAdminToken<{}, {}, TResetPasswordDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.resetAdminPassword(req.adminToken, req.body)

            return res.status(200).json({
                status: "success",
                message: "Tu contraseña se actualizó. Inicia sesión con tu contraseña nueva."
            });
        } catch (error) {
            next(error)
        }
    }

    static confirmAdminEmailChange = async (req: TRequestWithAdminToken<{}, {}, TConfirmEmailChangeDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.confirmAdminEmailChange(req.adminToken)

            res.clearCookie(SESSION_COOKIE, getClearSessionCookieOptions())

            return res.status(200).json({
                status: "success",
                message: "Correo actualizado. Inicia sesión con tu correo nuevo."
            });
        } catch (error) {
            next(error)
        }
    }

    static meAdmin = async (req: TRequestWithAdmin, res: Response, next: NextFunction) => {
        try {
            const data = await AuthService.meAdmin(req.admin.id)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static meOwner = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const data = await AuthService.meOwner(req.owner)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static registerOwner = async (req: TRequestWithInvitation<{}, {}, TRegisterOwnerDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.registerOwner(req.body, req.invitation)

            return res.status(201).json({
                status: "success",
                message: "Registro completado. Revisa tu correo para verificar tu cuenta."
            });
        } catch (error) {
            next(error)
        }
    }

    static verifyOwnerEmail = async (req: TRequestWithOwnerToken<{}, {}, TVerifyEmailDto>, res: Response, next: NextFunction) => {
        try {
            const verifiedNow = await AuthService.verifyOwnerEmail(req.ownerToken)

            return res.status(200).json({
                status: "success",
                message: verifiedNow ? "Tu correo quedó confirmado" : "Tu correo ya estaba confirmado"
            });
        } catch (error) {
            next(error)
        }
    }

    static confirmOwnerEmailChange = async (req: TRequestWithOwnerToken<{}, {}, TConfirmEmailChangeDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.confirmOwnerEmailChange(req.ownerToken)

            res.clearCookie(SESSION_COOKIE, getClearSessionCookieOptions())

            return res.status(200).json({
                status: "success",
                message: "Correo actualizado. Inicia sesión con tu correo nuevo."
            });
        } catch (error) {
            next(error)
        }
    }

    static resendOwnerVerifyEmail = async (req: Request<{}, {}, TResendVerifyEmailDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.resendOwnerVerifyEmail(req.body)

            return res.status(200).json({
                status: "success",
                message: "Si tu correo está registrado y sin confirmar, te enviamos un enlace nuevo."
            });
        } catch (error) {
            next(error)
        }
    }

    static loginOwner = async (req: Request<{}, {}, TLoginDto>, res: Response, next: NextFunction) => {
        try {
            const token = await AuthService.loginOwner(req.body)

            res.cookie(SESSION_COOKIE, token, getSessionCookieOptions(AccountType.OWNER));

            return res.status(200).json({
                status: "success",
                message: "Sesión iniciada"
            });
        } catch (error) {
            next(error)
        }
    }

    static forgotOwnerPassword = async (req: Request<{}, {}, TForgotPasswordDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.forgotOwnerPassword(req.body)

            return res.status(200).json({
                status: "success",
                message: "Si tu correo está vinculado a una cuenta, te enviamos un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam."
            });
        } catch (error) {
            next(error)
        }
    }

    static checkResetPasswordToken = async (req: Request, res: Response) => {
        return res.status(200).json({
            status: "success",
            message: "Enlace válido"
        });
    }

    static resetOwnerPassword = async (req: TRequestWithOwnerToken<{}, {}, TResetPasswordDto>, res: Response, next: NextFunction) => {
        try {
            await AuthService.resetOwnerPassword(req.ownerToken, req.body)

            return res.status(200).json({
                status: "success",
                message: "Tu contraseña se actualizó. Inicia sesión con tu contraseña nueva."
            });
        } catch (error) {
            next(error)
        }
    }

    static logout = async (req: Request, res: Response) => {
        res.clearCookie(SESSION_COOKIE, getClearSessionCookieOptions())

        return res.status(200).json({
            status: "success",
            message: "Sesión cerrada"
        });
    }

}
