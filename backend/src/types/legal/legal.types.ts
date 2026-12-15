export type TLegalDocumentQuery = {
    id: number
    version: string
    content: string
    publishedAt: Date
}

export type TLegalVersion = { id: number, publishedAt: Date }

export type TLegalVersions = {
    privacyNotices: TLegalVersion[]
    termsOfService: TLegalVersion[]
}

export type TLegalVersionsCache = { versions: Promise<TLegalVersions>, loadedAt: number }
