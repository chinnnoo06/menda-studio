import { CompanyPlan } from '../../enums/company/company.enums'

export type TOwnerMeQuery = {
    fullName: string
    email: string
    avatar: string | null
    company: {
        name: string
        domain: string
        plan: CompanyPlan
        isSuspended: boolean
        hasBlog: boolean
        branding: {
            logoLight: string | null
            logoDark: string | null
            primaryColor: string
            secondaryColor: string
            accentColor: string
        } | null
    }
}

export type TOwnerProfileQuery = {
    fullName: string
    email: string
    pendingEmail: string | null
    avatar: string | null
}
