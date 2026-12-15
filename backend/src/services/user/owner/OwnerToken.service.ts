import { Transaction } from "sequelize";
import db from "../../../config/db";
import Owner from "../../../models/user/owner/Owner";
import { OwnerTokenRepository } from "../../../repositories/user/owner/OwnerToken.repository";
import { OwnerTokenType } from "../../../types/enums/owner.enums";
import { generateUniqueToken } from "../../../utils/token";

const RESEND_COOLDOWN_MS = 60 * 1000

export class OwnerTokenService {

    static async issueToken(ownerId: Owner['id'], type: OwnerTokenType, expiresInHours: number, transaction?: Transaction) {
        const t = transaction ?? await db.transaction()

        try {
            await OwnerTokenRepository.revokePending(ownerId, type, t)

            const { token, hashed } = await generateUniqueToken((hashed) => OwnerTokenRepository.findByTokenHash(hashed, t))

            await OwnerTokenRepository.create({
                ownerId,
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

    static async isCooldownActive(ownerId: Owner['id'], type: OwnerTokenType) {
        const lastToken = await OwnerTokenRepository.findLatest(ownerId, type)
        return !!lastToken && Date.now() - lastToken.createdAt.getTime() < RESEND_COOLDOWN_MS
    }

}
