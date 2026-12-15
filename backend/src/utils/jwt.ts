import jwt from 'jsonwebtoken'
import type { CookieOptions } from 'express'
import { SECRET_KEY, ADMIN_SECRET_KEY, IS_PROD } from '../config/env'
import { TUserPayload } from '../types/user/user.types'
import { AccountType } from '../types/enums/user.enums'

const HOUR = 60 * 60

const SESSION_SECONDS: Record<AccountType, number> = {
    [AccountType.ADMIN]: 2 * HOUR,
    [AccountType.OWNER]: 12 * HOUR
}

const getSecret = (type: AccountType) =>
    type === AccountType.ADMIN ? ADMIN_SECRET_KEY : SECRET_KEY

export const SESSION_COOKIE = 'token'

export const generateJWT = (payload: TUserPayload) => {
    return jwt.sign(payload, getSecret(payload.type), {
        expiresIn: SESSION_SECONDS[payload.type]
    })
}

export const verifyJWT = (token: string, type: AccountType) => {
    return jwt.verify(token, getSecret(type)) as TUserPayload
}

const BASE_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: 'lax'
}

export const getSessionCookieOptions = (type: AccountType): CookieOptions => ({
    ...BASE_COOKIE_OPTIONS,
    maxAge: SESSION_SECONDS[type] * 1000
})

// Para borrar la cookie, el navegador exige las mismas opciones con las que se creó (sin maxAge)
export const getClearSessionCookieOptions = (): CookieOptions => ({ ...BASE_COOKIE_OPTIONS })
