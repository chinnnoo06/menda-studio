import { Router } from "express"
import { authOwner } from "../../middleware/auth"
import { ownerLegalAccepted } from "../../middleware/legal"
import { companyApproved } from "../../middleware/company/company"
import analyticsRouter from "../analytics/Analytics.routes"

const router: Router = Router()

router.use(authOwner, ownerLegalAccepted, companyApproved)

router.use('/analytics', analyticsRouter)

// Rutas del owner sobre su empresa (/api/company), pendientes. Ver CLAUDE.md, sección 7:
// - PATCH /             editar la información de la empresa (TUpdateCompanyInfoDto)
// - GET   /sources      estado de las conexiones (solo lectura)

export default router
