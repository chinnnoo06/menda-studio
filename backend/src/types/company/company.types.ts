import { CompanyPlan } from '../enums/company/company.enums'
import { ConversionSource } from '../enums/company/conversionDefinition.enums'
import { DataSourceStatus, DataSourceType } from '../enums/company/dataSource.enums'

export type TCompanyInListQuery = {
    id: number
    name: string
    domain: string
    plan: CompanyPlan
    hasBlog: boolean
    isSuspended: boolean
    createdAt: Date
}

export type TCompanyForAdminQuery = TCompanyInListQuery & {
    suspensionReason: string | null
    branding: {
        logoLight: string | null
        logoDark: string | null
        primaryColor: string
        secondaryColor: string
        accentColor: string
    } | null
    dataSources: {
        id: number
        type: DataSourceType
        identifier: string
        status: DataSourceStatus
        lastError: string | null
        lastTestedAt: Date | null
    }[]
    conversionDefinitions: {
        id: number
        channel: string
        label: string
        source: ConversionSource
        rule: string
        isActive: boolean
    }[]
    siteSections: {
        id: number
        name: string
        pathPrefix: string
        sortOrder: number
        countsAsInterest: boolean
    }[]
}
