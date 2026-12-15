import { Router } from "express"
import { handleInputErrors, parseJsonFields, validateOptionalImagesFormat } from "../../middleware/reqValidation"
import { companyLogoUploads } from "../../middleware/uploads"
import { converToWebP } from "../../middleware/convertToWebp"
import { validateCreateInvitationInput, validateGetInvitationsQueryParams, validateInvitationExists, validateInvitationIdParam } from "../../middleware/company/invitation"
import { InvitationController } from "../../controllers/company/Invitation.controller"
import { validateCompanyExists, validateCompanyIdParam, validateGetCompaniesQueryParams, validateSuspendCompanyInput, validateCreateCompanyInput } from "../../middleware/company/company"
import { CompanyController } from "../../controllers/company/Company.controller"
import { authAdmin } from "../../middleware/auth"
import { validateChangePasswordInput, validateRequestEmailChangeInput } from "../../middleware/user/user"
import { AdminController } from "../../controllers/user/Admin.controller"
import { validateDataSourceExists, validateTestableSourceTypeParam } from "../../middleware/company/dataSource"
import { DataSourceTestController } from "../../controllers/analytics/DataSourceTest.controller"
import { validateConversionExists, validateConversionIdParam } from "../../middleware/company/conversionDefinition"
import { ConversionCountController } from "../../controllers/analytics/ConversionCount.controller"
import analyticsRouter from "../analytics/Analytics.routes"

const router: Router = Router()

router.use(authAdmin)

// --- Cuenta ---

router.patch('/account/email',
    validateRequestEmailChangeInput,
    handleInputErrors,
    AdminController.requestAdminEmailChange
)

router.patch('/account/password',
    validateChangePasswordInput,
    handleInputErrors,
    AdminController.changeAdminPassword
)

// --- Invitaciones ---

router.get('/invitations',
    validateGetInvitationsQueryParams,
    handleInputErrors,
    InvitationController.getInvitations
)

router.post('/invitations',
    validateCreateInvitationInput,
    handleInputErrors,
    InvitationController.createInvitation
)

router.patch('/invitations/:invitationId/revoke',
    validateInvitationIdParam,
    handleInputErrors,
    validateInvitationExists,
    InvitationController.revokeInvitation
)

// --- Empresas ---

router.get('/companies',
    validateGetCompaniesQueryParams,
    handleInputErrors,
    CompanyController.getCompanies
)

router.post('/companies',
    companyLogoUploads.fields([{ name: "logoLight", maxCount: 1 }, { name: "logoDark", maxCount: 1 }]),
    validateOptionalImagesFormat,
    parseJsonFields(["hasBlog", "branding", "dataSources", "conversionDefinitions", "siteSections"]),
    validateCreateCompanyInput,
    handleInputErrors,
    converToWebP,
    CompanyController.createCompany
)

router.get('/companies/:companyId',
    validateCompanyIdParam,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.getCompanyForAdmin
)

router.patch('/companies/:companyId/suspend',
    validateCompanyIdParam,
    validateSuspendCompanyInput,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.suspendCompany
)

router.patch('/companies/:companyId/reactivate',
    validateCompanyIdParam,
    handleInputErrors,
    validateCompanyExists,
    CompanyController.reactivateCompany
)

// --- Analítica de una empresa ---

router.post('/companies/:companyId/sources/:type/test',
    validateCompanyIdParam,
    validateTestableSourceTypeParam,
    handleInputErrors,
    validateCompanyExists,
    validateDataSourceExists,
    DataSourceTestController.testConnection
)

router.get('/companies/:companyId/conversions/:conversionId/count',
    validateCompanyIdParam,
    validateConversionIdParam,
    handleInputErrors,
    validateCompanyExists,
    validateConversionExists,
    ConversionCountController.getLast30DaysCount
)

// "Ver como cliente": las mismas pantallas que /api/company/analytics
router.use('/companies/:companyId/analytics',
    validateCompanyIdParam,
    handleInputErrors,
    validateCompanyExists,
    analyticsRouter
)

export default router
