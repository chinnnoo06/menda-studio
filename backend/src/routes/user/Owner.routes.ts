import { Router } from "express"
import { authOwner } from "../../middleware/auth"
import { ownerLegalAccepted } from "../../middleware/legal"
import { companyApproved } from "../../middleware/company/company"
import { handleInputErrors, validateImagesFormat } from "../../middleware/reqValidation"
import { validateUpdateOwnerProfileInput } from "../../middleware/user/owner"
import { validateChangePasswordInput, validateRequestEmailChangeInput } from "../../middleware/user/user"
import { ownerAvatarUploads } from "../../middleware/uploads"
import { converToWebP } from "../../middleware/convertToWebp"
import { OwnerController } from "../../controllers/user/Owner.controller"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted, companyApproved)

router.get('/',
    OwnerController.getOwnerProfile
)

router.patch('/',
    validateUpdateOwnerProfileInput,
    handleInputErrors,
    OwnerController.updateOwnerProfile
)

router.patch('/avatar',
    ownerAvatarUploads.fields([{ name: "ownerAvatar", maxCount: 1 }]),
    validateImagesFormat,
    converToWebP,
    OwnerController.updateOwnerAvatar
)

router.delete('/avatar',
    OwnerController.deleteOwnerAvatar
)

router.patch('/password',
    validateChangePasswordInput,
    handleInputErrors,
    OwnerController.changeOwnerPassword
)

router.patch('/email',
    validateRequestEmailChangeInput,
    handleInputErrors,
    OwnerController.requestOwnerEmailChange
)

export default router
