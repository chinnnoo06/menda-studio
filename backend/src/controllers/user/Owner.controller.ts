import type { NextFunction, Response } from "express"
import { OwnerService } from "../../services/user/owner/Owner.service";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TUpdateOwnerProfileDto } from "../../types/user/owner/owner.dtos";
import { TChangePasswordDto, TRequestEmailChangeDto } from "../../types/user/user.dtos";
import { SESSION_COOKIE, getSessionCookieOptions } from "../../utils/jwt";
import { AccountType } from "../../types/enums/user.enums";
import { TMulterFiles } from "../../types/multer/multer.types";

export class OwnerController {

    static getOwnerProfile = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const owner = await OwnerService.getOwnerProfile(req.owner.id)

            return res.status(200).json({ status: "success", owner });
        } catch (error) {
            next(error)
        }
    }

    static updateOwnerProfile = async (req: TRequestWithOwner<{}, {}, TUpdateOwnerProfileDto>, res: Response, next: NextFunction) => {
        try {
            await OwnerService.updateOwnerProfile(req.owner.id, req.body)

            return res.status(200).json({
                status: "success",
                message: "Datos actualizados"
            });
        } catch (error) {
            next(error)
        }
    }

    static updateOwnerAvatar = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            await OwnerService.updateOwnerAvatar(req.owner.id, req.files as TMulterFiles | undefined)

            return res.status(200).json({
                status: "success",
                message: "Foto actualizada"
            });
        } catch (error) {
            next(error)
        }
    }

    static deleteOwnerAvatar = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            await OwnerService.deleteOwnerAvatar(req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Foto eliminada"
            });
        } catch (error) {
            next(error)
        }
    }

    static changeOwnerPassword = async (req: TRequestWithOwner<{}, {}, TChangePasswordDto>, res: Response, next: NextFunction) => {
        try {
            const token = await OwnerService.changeOwnerPassword(req.owner.id, req.body)

            res.cookie(SESSION_COOKIE, token, getSessionCookieOptions(AccountType.OWNER));

            return res.status(200).json({
                status: "success",
                message: "Contraseña actualizada. Cerramos tu sesión en los demás dispositivos."
            });
        } catch (error) {
            next(error)
        }
    }

    static requestOwnerEmailChange = async (req: TRequestWithOwner<{}, {}, TRequestEmailChangeDto>, res: Response, next: NextFunction) => {
        try {
            await OwnerService.requestOwnerEmailChange(req.owner.id, req.body)

            return res.status(200).json({
                status: "success",
                message: "Te enviamos un enlace a tu correo nuevo. Tu correo no cambia hasta que lo confirmes."
            });
        } catch (error) {
            next(error)
        }
    }

}
