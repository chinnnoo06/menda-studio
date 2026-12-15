export type TInvitationQuery = {
    id: number
    recipientNote: string | null
    expiresAt: Date
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date
    company: {
        id: number
        name: string
        domain: string
    }
    createdBy: {
        id: number
        name: string
        email: string
    }
}
