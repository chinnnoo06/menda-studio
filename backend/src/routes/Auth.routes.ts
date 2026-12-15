import { Router } from "express"
import { accountLimiter, adminLoginLimiter, loginLimiter } from "../config/limiter"
import { IS_DEV } from "../config/env"
import { handleInputErrors } from "../middleware/reqValidation"
import { validateLoginInput, validateRegisterAdminInput, validateRegisterOwnerInput, validateVerifyEmailInput, validateResendVerifyEmailInput, validateForgotPasswordInput, validateResetPasswordCheckInput, validateResetPasswordInput, validateConfirmEmailChangeInput, validateAdminResetPasswordToken, validateAdminEmailChangeToken, validateOwnerVerifyEmailToken, validateOwnerResetPasswordToken, validateOwnerEmailChangeToken } from "../middleware/authValidation"
import { validateInvitationToken, validateInvitationTokenInput } from "../middleware/company/invitation"
import { authAdmin, authOwner } from "../middleware/auth"
import { AuthController } from "../controllers/Auth.controller"
import { InvitationController } from "../controllers/company/Invitation.controller"

const router: Router = Router()

router.post('/logout', AuthController.logout)

// --- Admin ---

if (IS_DEV) {
    router.post('/admin/register',
        validateRegisterAdminInput,
        handleInputErrors,
        AuthController.registerAdmin
    )
}

router.post('/admin/login',
    adminLoginLimiter,
    validateLoginInput,
    handleInputErrors,
    AuthController.loginAdmin
)

router.get('/admin/me',
    authAdmin,
    AuthController.meAdmin
)

router.post('/admin/forgot-password',
    accountLimiter,
    validateForgotPasswordInput,
    handleInputErrors,
    AuthController.forgotAdminPassword
)

router.post('/admin/reset-password/check',
    accountLimiter,
    validateResetPasswordCheckInput,
    handleInputErrors,
    validateAdminResetPasswordToken,
    AuthController.checkResetPasswordToken
)

router.post('/admin/reset-password',
    accountLimiter,
    validateResetPasswordInput,
    handleInputErrors,
    validateAdminResetPasswordToken,
    AuthController.resetAdminPassword
)

router.post('/admin/confirm-email-change',
    accountLimiter,
    validateConfirmEmailChangeInput,
    handleInputErrors,
    validateAdminEmailChangeToken,
    AuthController.confirmAdminEmailChange
)

// --- Owner ---

router.post('/owner/invitation/check',
    accountLimiter,
    validateInvitationTokenInput,
    handleInputErrors,
    validateInvitationToken,
    InvitationController.checkInvitation
)

router.post('/owner/register',
    accountLimiter,
    validateRegisterOwnerInput,
    handleInputErrors,
    validateInvitationToken,
    AuthController.registerOwner
)

router.post('/owner/verify-email',
    accountLimiter,
    validateVerifyEmailInput,
    handleInputErrors,
    validateOwnerVerifyEmailToken,
    AuthController.verifyOwnerEmail
)

router.post('/owner/resend-verify-email',
    accountLimiter,
    validateResendVerifyEmailInput,
    handleInputErrors,
    AuthController.resendOwnerVerifyEmail
)

router.post('/owner/login',
    loginLimiter,
    validateLoginInput,
    handleInputErrors,
    AuthController.loginOwner
)

router.get('/owner/me',
    authOwner,
    AuthController.meOwner
)

router.post('/owner/forgot-password',
    accountLimiter,
    validateForgotPasswordInput,
    handleInputErrors,
    AuthController.forgotOwnerPassword
)

router.post('/owner/reset-password/check',
    accountLimiter,
    validateResetPasswordCheckInput,
    handleInputErrors,
    validateOwnerResetPasswordToken,
    AuthController.checkResetPasswordToken
)

router.post('/owner/reset-password',
    accountLimiter,
    validateResetPasswordInput,
    handleInputErrors,
    validateOwnerResetPasswordToken,
    AuthController.resetOwnerPassword
)

router.post('/owner/confirm-email-change',
    accountLimiter,
    validateConfirmEmailChangeInput,
    handleInputErrors,
    validateOwnerEmailChangeToken,
    AuthController.confirmOwnerEmailChange
)

export default router
