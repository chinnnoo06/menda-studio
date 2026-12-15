import { Table, Column, Model, DataType, AllowNull, Default, Unique, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Company from './Company'

@Table({
    tableName: 'CompanyBranding'
})

class CompanyBranding extends Model<InferAttributes<CompanyBranding>, InferCreationAttributes<CompanyBranding, {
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
    @Unique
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

    // File names inside UPLOADS_PATH, already converted to WebP
    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare logoLight: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare logoDark: CreationOptional<string | null>

    @AllowNull(false)
    @Default('#1F2937')
    @Column({
        type: DataType.STRING(7)
    })
    declare primaryColor: CreationOptional<string>

    @AllowNull(false)
    @Default('#6B7280')
    @Column({
        type: DataType.STRING(7)
    })
    declare secondaryColor: CreationOptional<string>

    @AllowNull(false)
    @Default('#2563EB')
    @Column({
        type: DataType.STRING(7)
    })
    declare accentColor: CreationOptional<string>
}

export default CompanyBranding;
