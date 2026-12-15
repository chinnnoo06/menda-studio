import { Transaction } from "sequelize";
import db from "../../../config/db";
import Admin from "../../../models/user/admin/Admin";
import { AdminTokenRepository } from "../../../repositories/user/admin/AdminToken.repository";
import { AdminTokenType } from "../../../types/enums/admin.enums";
import { generateUniqueToken } from "../../../utils/token";

const RESEND_COOLDOWN_MS = 60 * 1000

export class AdminTokenService {

    static async issueToken(adminId: Admin['id'], type: AdminTokenType, expiresInHours: number, transaction?: Transaction) {
        const t = transaction ?? await db.transaction()

        try {
            await AdminTokenRepository.revokePending(adminId, type, t)

            const { token, hashed } = await generateUniqueToken((hashed) => AdminTokenRepository.findByTokenHash(hashed, t))

            await AdminTokenRepository.create({
                adminId,
                type,
                tokenHash: hashed,
                expiresAt: new Date(Date.now() + expiresInHours * 60 * 60 * 1000)
            }, t)

            if (!transaction) await t.commit()
            return token
        } catch (error) {
            if (!transaction) await t.rollback()
            throw error
        }
    }

    static async isCooldownActive(adminId: Admin['id'], type: AdminTokenType) {
        const lastToken = await AdminTokenRepository.findLatest(adminId, type)
        return !!lastToken && Date.now() - lastToken.createdAt.getTime() < RESEND_COOLDOWN_MS
    }

}
