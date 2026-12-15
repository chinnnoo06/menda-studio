import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import Company from './Company'
import { DataSourceStatus, DataSourceType } from '../../types/enums/company/dataSource.enums'

@Table({
    tableName: 'DataSource',
    indexes: [
        { fields: ['companyId', 'type'], unique: true }
    ]
})

class DataSource extends Model<InferAttributes<DataSource>, InferCreationAttributes<DataSource, {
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
        type: DataType.ENUM(...Object.values(DataSourceType))
    })
    declare type: DataSourceType

    // GA4 property ID, Search Console URL or PostHog project ID
    @AllowNull(false)
    @Column({
        type: DataType.STRING(255)
    })
    declare identifier: string

    @AllowNull(false)
    @Default(DataSourceStatus.OFF)
    @Column({
        type: DataType.ENUM(...Object.values(DataSourceStatus))
    })
    declare status: CreationOptional<DataSourceStatus>

    @AllowNull(true)
    @Column({
        type: DataType.TEXT
    })
    declare lastError: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare lastTestedAt: CreationOptional<Date | null>
}

export default DataSource;
