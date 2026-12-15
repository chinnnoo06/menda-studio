import { rateLimit } from 'express-rate-limit'
import { IS_PROD } from './env'

const ONE_MINUTE = 60 * 1000

const rateLimitResponse = {
    message: 'Has alcanzado el límite de peticiones. Intenta de nuevo más tarde.',
    code: 'RATE_LIMIT_EXCEEDED'
}

const baseOptions = {
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitResponse
} as const

export const generalLimiter = rateLimit({
    ...baseOptions,
    windowMs: ONE_MINUTE,
    limit: IS_PROD ? 300 : 1000
})

export const loginLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 20 : 100,
    skipSuccessfulRequests: true
})

export const adminLoginLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 5 : 100,
    skipSuccessfulRequests: true
})

export const accountLimiter = rateLimit({
    ...baseOptions,
    windowMs: 15 * ONE_MINUTE,
    limit: IS_PROD ? 10 : 100
})
