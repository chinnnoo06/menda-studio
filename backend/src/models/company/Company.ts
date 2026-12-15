import { Table, Column, Model, DataType, AllowNull, Default, Unique, HasMany, HasOne } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import { CompanyPlan } from '../../types/enums/company/company.enums'
import CompanyBranding from './CompanyBranding'
import ConversionDefinition from './ConversionDefinition'
import DataSource from './DataSource'
import SiteSection from './SiteSection'

@Table({
    tableName: 'Company'
})

class Company extends Model<InferAttributes<Company>, InferCreationAttributes<Company, {
    omit: 'branding' | 'dataSources' | 'conversionDefinitions' | 'siteSections'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare name: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(255)
    })
    declare domain: string

    @AllowNull(false)
    @Default(CompanyPlan.PANEL)
    @Column({
        type: DataType.ENUM(...Object.values(CompanyPlan))
    })
    declare plan: CreationOptional<CompanyPlan>

    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare hasBlog: CreationOptional<boolean>

    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isSuspended: CreationOptional<boolean>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare suspensionReason: CreationOptional<string | null>

    @HasOne(() => CompanyBranding, { foreignKey: 'companyId' })
    declare branding?: NonAttribute<CompanyBranding>

    @HasMany(() => DataSource, { foreignKey: 'companyId' })
    declare dataSources?: NonAttribute<DataSource[]>

    @HasMany(() => ConversionDefinition, { foreignKey: 'companyId' })
    declare conversionDefinitions?: NonAttribute<ConversionDefinition[]>

    @HasMany(() => SiteSection, { foreignKey: 'companyId' })
    declare siteSections?: NonAttribute<SiteSection[]>
}

export default Company;
