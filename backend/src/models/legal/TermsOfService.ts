import { Table, Column, Model, DataType, AllowNull, Unique, Index } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize'

@Table({
    tableName: 'TermsOfService'
})

class TermsOfService extends Model<InferAttributes<TermsOfService>, InferCreationAttributes<TermsOfService>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(20)
    })
    declare version: string

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare content: string

    @AllowNull(false)
    @Index
    @Column({
        type: DataType.DATE
    })
    declare publishedAt: Date
}

export default TermsOfService;
