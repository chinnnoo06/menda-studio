import { Table, Column, Model, DataType, AllowNull, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Owner from './Owner'
import { OwnerTokenType } from '../../../types/enums/owner.enums'

@Table({
    tableName: 'OwnerToken',
    indexes: [
        { fields: ['ownerId', 'type'] }
    ]
})

class OwnerToken extends Model<InferAttributes<OwnerToken>, InferCreationAttributes<OwnerToken, {
    omit: 'owner'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Owner)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare ownerId: number

    @BelongsTo(() => Owner, {
        foreignKey: 'ownerId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare owner?: NonAttribute<Owner>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(OwnerTokenType))
    })
    declare type: OwnerTokenType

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

export default OwnerToken;
