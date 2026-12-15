import { CreationAttributes, Transaction } from "sequelize"
import AdminToken from "../../../models/user/admin/AdminToken"

export class AdminTokenRepository {

    static async create(data: CreationAttributes<AdminToken>, transaction?: Transaction) {
        return AdminToken.create(data, { transaction })
    }

    static async findByHash(tokenHash: AdminToken['tokenHash'], type: AdminToken['type']) {
        return AdminToken.findOne({
            where: { tokenHash, type }
        })
    }

    static async markAsUsed(id: AdminToken['id'], transaction: Transaction) {
        const [affectedRows] = await AdminToken.update(
            { usedAt: new Date() },
            { where: { id, usedAt: null, revokedAt: null }, transaction }
        )
        return affectedRows
    }

    static async findLatest(adminId: AdminToken['adminId'], type: AdminToken['type']) {
        return AdminToken.findOne({
            where: { adminId, type },
            attributes: ['id', 'createdAt'],
            order: [['createdAt', 'DESC']]
        })
    }

    static async revokePending(adminId: AdminToken['adminId'], type: AdminToken['type'], transaction: Transaction) {
        return AdminToken.update(
            { revokedAt: new Date() },
            { where: { adminId, type, usedAt: null, revokedAt: null }, transaction }
        )
    }

    static async findByTokenHash(tokenHash: AdminToken['tokenHash'], transaction?: Transaction) {
        return AdminToken.findOne({
            where: { tokenHash },
            transaction
        })
    }

}
