import { Table, Column, Model, DataType, AllowNull, Default, Unique, Index, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from 'sequelize'
import PrivacyNotice from '../../legal/PrivacyNotice'
import TermsOfService from '../../legal/TermsOfService'
import Company from '../../company/Company'

@Table({
    tableName: 'Owner'
})

class Owner extends Model<InferAttributes<Owner>, InferCreationAttributes<Owner, {
    omit: 'company' | 'privacyNotice' | 'termsOfService'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Index
    @Column({
        type: DataType.INTEGER
    })
    declare companyId: number

    @BelongsTo(() => Company, {
        foreignKey: 'companyId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(120)
    })
    declare fullName: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(160)
    })
    declare email: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(160)
    })
    declare pendingEmail: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare avatar: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(255)
    })
    declare password: string

    @AllowNull(false)
    @Default(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isVerified: CreationOptional<boolean>

    @AllowNull(false)
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isActive: CreationOptional<boolean>

    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare tokenVersion: CreationOptional<number>

    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare lastAccessAt: CreationOptional<Date | null>

    // --- Documentos legales aceptados al registrarse ---

    @ForeignKey(() => PrivacyNotice)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare privacyNoticeId: number

    @BelongsTo(() => PrivacyNotice, {
        foreignKey: 'privacyNoticeId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare privacyNotice?: NonAttribute<PrivacyNotice>

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare privacyAcceptedAt: Date

    @ForeignKey(() => TermsOfService)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare termsOfServiceId: number

    @BelongsTo(() => TermsOfService, {
        foreignKey: 'termsOfServiceId',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    })
    declare termsOfService?: NonAttribute<TermsOfService>

    @AllowNull(false)
    @Column({
        type: DataType.DATE
    })
    declare termsAcceptedAt: Date
}

export default Owner;
