import { HttpError } from "../utils/error";
import { TForgotPasswordDto, TLoginDto, TRegisterAdminDto, TRegisterOwnerDto, TResendVerifyEmailDto, TResetPasswordDto } from "../types/auth/auth.dtos";
import { generateJWT } from "../utils/jwt";
import { AdminRepository } from "../repositories/user/admin/Admin.repository";
import { checkPassword, hashPassword } from "../utils/password";
import { AccountType } from "../types/enums/user.enums";
import { TOwnerSessionQuery, TUserPayload } from "../types/user/user.types";
import { TOwnerMeQuery } from "../types/user/owner/owner.types";
import db from "../config/db";
import { AuthEmail } from "../emails/AuthEmail";
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import AdminToken from "../models/user/admin/AdminToken";
import OwnerToken from "../models/user/owner/OwnerToken";
import Invitation from "../models/company/Invitation";
import { AdminTokenRepository } from "../repositories/user/admin/AdminToken.repository";
import { AdminTokenType } from "../types/enums/admin.enums";
import { AdminTokenService } from "./user/admin/AdminToken.service";

const EMAIL_VERIFICATION_HOURS = 24
const PASSWORD_RESET_HOURS = 1

export class AuthService {

    // --- Admin ---

    static async registerAdmin(data: TRegisterAdminDto) {
        const adminExist = await AdminRepository.findByEmail(data.email)

        if (adminExist) throw new HttpError(409, "Este correo ya está registrado");

        await AdminRepository.register({
            name: data.name,
            email: data.email,
            password: await hashPassword(data.password)
        })
    }

    static async loginAdmin(data: TLoginDto) {
        const admin = await AdminRepository.findByEmail(data.email)

        const isPasswordCorrect = admin ? await checkPassword(data.password, admin.password) : false

        if (!admin || !isPasswordCorrect) {
            throw new HttpError(401, "Correo o contraseña incorrectos")
        }

        if (!admin.isActive) {
            throw new HttpError(403, "Tu cuenta está desactivada")
        }

        admin.lastAccessAt = new Date()
        await admin.save()

        const payload: TUserPayload = {
            id: admin.id,
            type: AccountType.ADMIN,
            tokenVersion: admin.tokenVersion
        }

        return generateJWT(payload)
    }

    static async forgotAdminPassword(data: TForgotPasswordDto) {
        const admin = await AdminRepository.findByEmail(data.email)

        if (!admin || !admin.isActive) return

        if (await AdminTokenService.isCooldownActive(admin.id, AdminTokenType.PASSWORD_RESET)) return

        const token = await AdminTokenService.issueToken(admin.id, AdminTokenType.PASSWORD_RESET, PASSWORD_RESET_HOURS)

        try {
            await AuthEmail.sendAdminPasswordResetEmail({ fullName: admin.name, email: admin.email, token }, PASSWORD_RESET_HOURS)
        } catch (error) {
            console.error("No se pudo enviar el correo para restablecer la contraseña del admin", error)
        }
    }

    static async resetAdminPassword(adminToken: AdminToken, data: TResetPasswordDto) {
        const t = await db.transaction()

        try {
            const affectedRows = await AdminTokenRepository.markAsUsed(adminToken.id, t)

            if (affectedRows === 0) {
                throw new HttpError(400, "El enlace para restablecer tu contraseña no es válido o ya expiró")
            }

            await AdminRepository.resetPassword(adminToken.adminId, await hashPassword(data.password), t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static async confirmAdminEmailChange(adminToken: AdminToken) {
        const t = await db.transaction()

        let notice: { fullName: string, oldEmail: string, newEmail: string } | null = null

        try {
            const affectedRows = await AdminTokenRepository.markAsUsed(adminToken.id, t)

            if (affectedRows === 0) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const admin = await AdminRepository.findByIdForUpdate(adminToken.adminId, t)

            if (!admin || !admin.pendingEmail) throw new HttpError(400, "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil.")

            const adminWithEmail = await AdminRepository.findByEmail(admin.pendingEmail, t)

            if (adminWithEmail) {
                admin.pendingEmail = null
                await admin.save({ transaction: t })
            } else {
                notice = { fullName: admin.name, oldEmail: admin.email, newEmail: admin.pendingEmail }

                admin.email = admin.pendingEmail
                admin.pendingEmail = null
                admin.tokenVersion = admin.tokenVersion + 1
                await admin.save({ transaction: t })
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            // Si dos cuentas lo confirman a la vez, lo frena el índice único
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe una cuenta con este correo")
            throw error
        }

        if (!notice) throw new HttpError(409, "Ya existe una cuenta con este correo")

        try {
            await AuthEmail.sendAdminEmailChangedNotice({ fullName: notice.fullName, email: notice.oldEmail }, notice.newEmail)
        } catch (error) {
            console.error("No se pudo enviar el aviso de cambio de correo del admin", error)
        }
    }

    static async meAdmin(adminId: number) {
        const admin = await AdminRepository.getMeQuery(adminId)
        if (!admin) throw new HttpError(401, "Sesión no válida")
        return admin
    }

    // --- Owner (definido, pendiente de implementar) ---

    // Transacción: bloquea la invitación (sigue pendiente), revisa que el correo no exista, crea el Owner
    // con invitation.companyId y las versiones legales vigentes (LegalService.getCurrentVersionIds),
    // marca la invitación como usada y emite el token de verificación. Después manda el correo (EMAIL_VERIFICATION_HOURS)
    static async registerOwner(data: TRegisterOwnerDto, invitation: Invitation): Promise<void> {
        throw new Error("AuthService.registerOwner: pendiente de implementar")
    }

    // Marca el token como usado y el Owner como verificado. false si el token ya se había usado
    static async verifyOwnerEmail(ownerToken: OwnerToken): Promise<boolean> {
        throw new Error("AuthService.verifyOwnerEmail: pendiente de implementar")
    }

    // Si existe y no está verificado, manda un enlace nuevo (respetando el cooldown). Responde igual exista o no
    static async resendOwnerVerifyEmail(data: TResendVerifyEmailDto): Promise<void> {
        throw new Error("AuthService.resendOwnerVerifyEmail: pendiente de implementar")
    }

    // Correo y contraseña → JWT. Revisa isActive e isVerified y actualiza lastAccessAt
    static async loginOwner(data: TLoginDto): Promise<string> {
        throw new Error("AuthService.loginOwner: pendiente de implementar")
    }

    // Datos de la sesión (GET /auth/owner/me) más si tiene legal pendiente (LegalService.hasPendingLegal)
    static async meOwner(session: TOwnerSessionQuery): Promise<TOwnerMeQuery & { pendingLegal: boolean }> {
        throw new Error("AuthService.meOwner: pendiente de implementar")
    }

    // Emite el token de recuperación (PASSWORD_RESET_HOURS, con cooldown) y manda el correo. Responde igual exista o no
    static async forgotOwnerPassword(data: TForgotPasswordDto): Promise<void> {
        throw new Error("AuthService.forgotOwnerPassword: pendiente de implementar")
    }

    // Transacción: marca el token como usado, guarda la contraseña nueva e incrementa tokenVersion
    static async resetOwnerPassword(ownerToken: OwnerToken, data: TResetPasswordDto): Promise<void> {
        throw new Error("AuthService.resetOwnerPassword: pendiente de implementar")
    }

    // Transacción: marca el token como usado, pasa pendingEmail a email (si nadie lo tomó) e incrementa tokenVersion.
    // Después avisa al correo anterior (AuthEmail.sendOwnerEmailChangedNotice)
    static async confirmOwnerEmailChange(ownerToken: OwnerToken): Promise<void> {
        throw new Error("AuthService.confirmOwnerEmailChange: pendiente de implementar")
    }

}
