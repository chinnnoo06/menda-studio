import { Router } from "express"
import { handleInputErrors } from "../middleware/reqValidation"
import { validateAcceptLegalInput } from "../middleware/legal"
import { authOwner } from "../middleware/auth"
import { LegalController } from "../controllers/Legal.controller"

const router: Router = Router()

// Este router NUNCA lleva ownerLegalAccepted: si no, nadie podría aceptar.
// Sin router.use: conviven rutas públicas y del owner, cada una con su propio auth.

router.get('/privacy-notice',
    LegalController.getCurrentPrivacyNotice
)

router.get('/terms',
    LegalController.getCurrentTermsOfService
)

router.post('/owner/accept',
    authOwner,
    validateAcceptLegalInput,
    handleInputErrors,
    LegalController.acceptLegal
)

export default router
