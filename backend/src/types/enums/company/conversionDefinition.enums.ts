// Channel is stored as STRING so new channels don't need a migration
export enum ConversionChannel {
    WHATSAPP = 'whatsapp',
    FORM = 'form',
    PHONE = 'phone',
    EMAIL = 'email',
    CHAT = 'chat'
}

export enum ConversionSource {
    GA4 = 'ga4',
    POSTHOG = 'posthog'
}
