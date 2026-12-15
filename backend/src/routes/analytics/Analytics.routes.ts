import { Router } from "express"
import { handleInputErrors } from "../../middleware/reqValidation"
import { validateAnalyticsQueryParams } from "../../middleware/analytics"
import { AnalyticsController } from "../../controllers/analytics/Analytics.controller"

// Pantallas de analítica. Sin auth propio: se monta en /api/company (owner, companyApproved) y en
// /api/admin/companies/:companyId (admin, validateCompanyExists). Los dos dejan req.company
const router: Router = Router()

router.get('/summary',
    validateAnalyticsQueryParams,
    handleInputErrors,
    AnalyticsController.getSummary
)

router.get('/search',
    validateAnalyticsQueryParams,
    handleInputErrors,
    AnalyticsController.getSearch
)

router.get('/visits',
    validateAnalyticsQueryParams,
    handleInputErrors,
    AnalyticsController.getVisits
)

router.get('/contacts',
    validateAnalyticsQueryParams,
    handleInputErrors,
    AnalyticsController.getContacts
)

router.get('/blog',
    validateAnalyticsQueryParams,
    handleInputErrors,
    AnalyticsController.getBlog
)

router.get('/realtime', AnalyticsController.getRealtime)

export default router
