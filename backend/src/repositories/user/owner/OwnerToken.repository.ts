import { CreationAttributes, Transaction } from "sequelize"
import OwnerToken from "../../../models/user/owner/OwnerToken"

export class OwnerTokenRepository {

    static async create(data: CreationAttributes<OwnerToken>, transaction?: Transaction) {
        return OwnerToken.create(data, { transaction })
    }

    static async findByHash(tokenHash: OwnerToken['tokenHash'], type: OwnerToken['type']) {
        return OwnerToken.findOne({
            where: { tokenHash, type }
        })
    }

    static async markAsUsed(id: OwnerToken['id'], transaction: Transaction) {
        const [affectedRows] = await OwnerToken.update(
            { usedAt: new Date() },
            { where: { id, usedAt: null, revokedAt: null }, transaction }
        )
        return affectedRows
    }

    static async findLatest(ownerId: OwnerToken['ownerId'], type: OwnerToken['type']) {
        return OwnerToken.findOne({
            where: { ownerId, type },
            attributes: ['id', 'createdAt'],
            order: [['createdAt', 'DESC']]
        })
    }

    static async revokePending(ownerId: OwnerToken['ownerId'], type: OwnerToken['type'], transaction: Transaction) {
        return OwnerToken.update(
            { revokedAt: new Date() },
            { where: { ownerId, type, usedAt: null, revokedAt: null }, transaction }
        )
    }

    static async findByTokenHash(tokenHash: OwnerToken['tokenHash'], transaction?: Transaction) {
        return OwnerToken.findOne({
            where: { tokenHash },
            transaction
        })
    }

}
