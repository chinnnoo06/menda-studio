import { TCursorPaginationQueryParams } from '../common/common.dtos'
import { CompanyPlan } from '../enums/company/company.enums'
import { ConversionChannel, ConversionSource } from '../enums/company/conversionDefinition.enums'
import { DataSourceType } from '../enums/company/dataSource.enums'

export type TGetCompaniesQueryParams = TCursorPaginationQueryParams & {
    isSuspended?: 'true' | 'false'
}

// Admin: la empresa con todas sus relaciones. Los logos se suben aparte (multipart)
export type TCreateCompanyDto = {
    name: string
    domain: string
    plan: CompanyPlan
    hasBlog: boolean
    branding?: {
        primaryColor?: string
        secondaryColor?: string
        accentColor?: string
    }
    dataSources?: {
        type: DataSourceType
        identifier: string
    }[]
    conversionDefinitions?: {
        channel: ConversionChannel
        label: string
        source?: ConversionSource
        rule: string
        isActive?: boolean
    }[]
    siteSections?: {
        name: string
        pathPrefix: string
        sortOrder?: number
        countsAsInterest?: boolean
    }[]
}

// Owner: solo la información de la empresa (endpoint pendiente)
export type TUpdateCompanyInfoDto = {
    name: string
    domain: string
}

export type TSuspendCompanyDto = {
    reason: string
}
