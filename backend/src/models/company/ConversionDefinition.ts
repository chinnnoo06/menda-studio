import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Company from './Company'
import { ConversionSource } from '../../types/enums/company/conversionDefinition.enums'

@Table({
    tableName: 'ConversionDefinition',
    indexes: [
        { fields: ['companyId', 'channel'], unique: true }
    ]
})

class ConversionDefinition extends Model<InferAttributes<ConversionDefinition>, InferCreationAttributes<ConversionDefinition, {
    omit: 'company'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: number

    @BelongsTo(() => Company, {
        foreignKey: 'companyId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    // ConversionChannel value
    @AllowNull(false)
    @Column({
        type: DataType.STRING(30)
    })
    declare channel: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(60)
    })
    declare label: string

    @AllowNull(false)
    @Default(ConversionSource.GA4)
    @Column({
        type: DataType.ENUM(...Object.values(ConversionSource))
    })
    declare source: CreationOptional<ConversionSource>

    // GA4 key event name or PostHog HogQL condition
    @AllowNull(false)
    @Column({
        type: DataType.STRING(500)
    })
    declare rule: string

    @AllowNull(false)
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>
}

export default ConversionDefinition;
