export type TRegisterAdminDto = {
    name: string
    email: string
    password: string
}

export type TLoginDto = {
    email: string
    password: string
}

export type TRegisterOwnerDto = {
    token: string
    fullName: string
    email: string
    password: string
    acceptLegal: boolean
}

export type TVerifyEmailDto = {
    token: string
}

export type TResendVerifyEmailDto = {
    email: string
}

export type TForgotPasswordDto = {
    email: string
}

export type TResetPasswordDto = {
    token: string
    password: string
}

export type TConfirmEmailChangeDto = {
    token: string
}
