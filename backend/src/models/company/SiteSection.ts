import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Company from './Company'

@Table({
    tableName: 'SiteSection',
    indexes: [
        { fields: ['companyId', 'pathPrefix'], unique: true }
    ]
})

class SiteSection extends Model<InferAttributes<SiteSection>, InferCreationAttributes<SiteSection, {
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

    @AllowNull(false)
    @Column({
        type: DataType.STRING(60)
    })
    declare name: string

    // e.g. "/productos" groups every route that starts with it
    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare pathPrefix: string

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare sortOrder: CreationOptional<number>

    // Step 2 of the funnel: "viewed products or services"
    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare countsAsInterest: CreationOptional<boolean>
}

export default SiteSection;
