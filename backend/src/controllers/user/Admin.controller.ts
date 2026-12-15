import type { NextFunction, Response } from "express"
import { TRequestWithAdmin } from "../../types/express/user/admin/admin";
import { TChangePasswordDto, TRequestEmailChangeDto } from "../../types/user/user.dtos";
import { AdminService } from "../../services/user/admin/Admin.service";
import { getSessionCookieOptions, SESSION_COOKIE } from "../../utils/jwt";
import { AccountType } from "../../types/enums/user.enums";

export class AdminController {

    static requestAdminEmailChange = async (req: TRequestWithAdmin<{}, {}, TRequestEmailChangeDto>, res: Response, next: NextFunction) => {
        try {
            await AdminService.requestAdminEmailChange(req.admin.id, req.body)

            return res.status(200).json({
                status: "success",
                message: "Te enviamos un enlace a tu correo nuevo. Tu correo no cambia hasta que lo confirmes."
            });
        } catch (error) {
            next(error)
        }
    }

    static changeAdminPassword = async (req: TRequestWithAdmin<{}, {}, TChangePasswordDto>, res: Response, next: NextFunction) => {
        try {
            const token = await AdminService.changeAdminPassword(req.admin.id, req.body)

            res.cookie(SESSION_COOKIE, token, getSessionCookieOptions(AccountType.ADMIN));

            return res.status(200).json({
                status: "success",
                message: "Contraseña actualizada. Cerramos tu sesión en los demás dispositivos."
            });
        } catch (error) {
            next(error)
        }
    }

}
