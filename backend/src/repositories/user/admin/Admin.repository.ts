import { CreationAttributes, Transaction } from "sequelize"
import Admin from "../../../models/user/admin/Admin"
import { TSessionQuery } from "../../../types/user/user.types"
import { TAdminMeQuery } from "../../../types/user/admin/admin.types"

export class AdminRepository {

    static async register(data: CreationAttributes<Admin>,) {
        return Admin.create(data)
    }

    static async findById(id: Admin['id']) {
        return Admin.findByPk(id)
    }

    static async getSessionByIdQuery(id: Admin['id']): Promise<TSessionQuery | null> {
        const admin = await Admin.findByPk(id, {
            attributes: ['id', 'isActive', 'tokenVersion']
        })

        if (!admin) return null

        return admin.get({ plain: true }) as unknown as TSessionQuery
    }

    static async getMeQuery(id: Admin['id']): Promise<TAdminMeQuery | null> {
        const admin = await Admin.findByPk(id, {
            attributes: ['id', 'name', 'email']
        })

        return admin ? admin.get({ plain: true }) as unknown as TAdminMeQuery : null
    }

    static async findByEmail(email: Admin["email"], transaction?: Transaction) {
        return Admin.findOne({
            where: { email: email.toLowerCase() },
            transaction
        })
    }

    static async findByIdForUpdate(id: Admin['id'], transaction: Transaction) {
        return Admin.findByPk(id, {
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async resetPassword(id: Admin['id'], passwordHash: Admin['password'], transaction: Transaction) {
        await Admin.update(
            { password: passwordHash },
            { where: { id }, transaction }
        )
        await Admin.increment('tokenVersion', { where: { id }, transaction })
    }

}
