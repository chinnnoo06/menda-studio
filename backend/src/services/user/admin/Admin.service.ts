import db from "../../../config/db";
import Admin from "../../../models/user/admin/Admin";
import { AdminRepository } from "../../../repositories/user/admin/Admin.repository";
import { AdminTokenService } from "./AdminToken.service";
import { AuthEmail } from "../../../emails/AuthEmail";
import { AdminTokenType } from "../../../types/enums/admin.enums";
import { TEmailTokenData } from "../../../types/email/email.type";
import { TChangePasswordDto, TRequestEmailChangeDto } from "../../../types/user/user.dtos";
import { checkPassword, hashPassword } from "../../../utils/password";
import { HttpError } from "../../../utils/error";
import { AccountType } from "../../../types/enums/user.enums";
import { TUserPayload } from "../../../types/user/user.types";
import { generateJWT } from "../../../utils/jwt";

const EMAIL_CHANGE_HOURS = 24

export class AdminService {

    static async requestAdminEmailChange(adminId: Admin['id'], data: TRequestEmailChangeDto) {
        const t = await db.transaction()

        let emailData: TEmailTokenData

        try {
            // Con bloqueo: pendingEmail y el token se guardan juntos. Sin él, dos solicitudes simultáneas
            // podrían dejar el enlace de un correo apuntando al pendingEmail de la otra
            const admin = await AdminRepository.findByIdForUpdate(adminId, t)

            if (!admin) throw new HttpError(404, "Cuenta no encontrada")

            if (data.email === admin.email) throw new HttpError(400, "El correo nuevo es igual al actual")

            const isPasswordCorrect = await checkPassword(data.currentPassword, admin.password)

            if (!isPasswordCorrect) throw new HttpError(400, "La contraseña actual es incorrecta")

            const adminWithEmail = await AdminRepository.findByEmail(data.email, t)

            if (adminWithEmail) throw new HttpError(409, "Ya existe una cuenta con este correo")

            if (await AdminTokenService.isCooldownActive(admin.id, AdminTokenType.EMAIL_CHANGE)) {
                throw new HttpError(429, "Espera un minuto antes de pedir otro enlace")
            }

            admin.pendingEmail = data.email
            await admin.save({ transaction: t })

            const token = await AdminTokenService.issueToken(admin.id, AdminTokenType.EMAIL_CHANGE, EMAIL_CHANGE_HOURS, t)

            emailData = { fullName: admin.name, email: data.email, token }

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

        try {
            await AuthEmail.sendAdminEmailChangeEmail(emailData, EMAIL_CHANGE_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo para confirmar el cambio de correo del admin", error)
        }
    }

    static async changeAdminPassword(adminId: Admin['id'], data: TChangePasswordDto) {
        if (data.password === data.currentPassword) {
            throw new HttpError(400, "La contraseña nueva debe ser distinta de la actual")
        }

        const passwordHash = await hashPassword(data.password)

        const t = await db.transaction()

        let tokenVersion: number

        try {
            const admin = await AdminRepository.findByIdForUpdate(adminId, t)

            if (!admin) throw new HttpError(404, "Cuenta no encontrada")

            const isPasswordCorrect = await checkPassword(data.currentPassword, admin.password)

            if (!isPasswordCorrect) throw new HttpError(400, "La contraseña actual es incorrecta")

            admin.password = passwordHash
            admin.tokenVersion = admin.tokenVersion + 1
            await admin.save({ transaction: t })

            tokenVersion = admin.tokenVersion

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

        const payload: TUserPayload = {
            id: adminId,
            type: AccountType.ADMIN,
            tokenVersion
        }

        return generateJWT(payload)
    }

}
