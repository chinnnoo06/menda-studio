import { Table, Column, Model, DataType, AllowNull, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Admin from './Admin'
import { AdminTokenType } from '../../../types/enums/admin.enums'

@Table({
    tableName: 'AdminToken',
    indexes: [
        { fields: ['adminId', 'type'] }
    ]
})

class AdminToken extends Model<InferAttributes<AdminToken>, InferCreationAttributes<AdminToken, {
    omit: 'admin'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Admin)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare adminId: number

    @BelongsTo(() => Admin, {
        foreignKey: 'adminId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare admin?: NonAttribute<Admin>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(AdminTokenType))
    })
    declare type: AdminTokenType

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(64)
    })
    declare tokenHash: string

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare expiresAt: Date

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare usedAt: CreationOptional<Date | null>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare revokedAt: CreationOptional<Date | null>

    declare createdAt: CreationOptional<Date>
}

export default AdminToken;
