import { AccountType } from '../enums/user.enums'

export type TUserPayload = {
    id: number
    type: AccountType
    tokenVersion: number
}

export type TSessionQuery = {
    id: number
    isActive: boolean
    tokenVersion: number
}

export type TOwnerSessionQuery = TSessionQuery & {
    companyId: number
    privacyNoticeId: number
    termsOfServiceId: number
}
