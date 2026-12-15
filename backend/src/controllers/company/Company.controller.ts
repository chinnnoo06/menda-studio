import type { NextFunction, Request, Response } from "express"
import { TCreateCompanyDto, TGetCompaniesQueryParams, TSuspendCompanyDto } from "../../types/company/company.dtos";
import { CompanyService } from "../../services/company/Company.service";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TMulterFiles } from "../../types/multer/multer.types";

export class CompanyController {

    // --- Admin ---

    static getCompanies = async (req: Request<{}, {}, {}, TGetCompaniesQueryParams>, res: Response, next: NextFunction) => {
        const limit = 10
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined
        const isSuspended = req.query.isSuspended !== undefined ? req.query.isSuspended === 'true' : undefined

        try {
            const data = await CompanyService.getCompanies(limit, cursor, isSuspended)

            return res.status(200).json({ status: "success", ...data });
        } catch (error) {
            next(error)
        }
    }

    static getCompanyForAdmin = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const company = await CompanyService.getCompanyForAdmin(req.company.id)

            return res.status(200).json({ status: "success", company });
        } catch (error) {
            next(error)
        }
    }

    static createCompany = async (req: Request<{}, {}, TCreateCompanyDto>, res: Response, next: NextFunction) => {
        const files = req.files as TMulterFiles | undefined

        try {
            await CompanyService.createCompany(req.body, files)

            return res.status(201).json({
                status: "success",
                message: "Empresa creada"
            });
        } catch (error) {
            next(error)
        }
    }

    static suspendCompany = async (req: TRequestWithCompany<{}, {}, TSuspendCompanyDto>, res: Response, next: NextFunction) => {
        try {
            await CompanyService.suspendCompany(req.company, req.body)

            return res.status(200).json({
                status: "success",
                message: "Empresa suspendida"
            });
        } catch (error) {
            next(error)
        }
    }

    static reactivateCompany = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            await CompanyService.reactivateCompany(req.company)

            return res.status(200).json({
                status: "success",
                message: "Empresa reactivada"
            });
        } catch (error) {
            next(error)
        }
    }

}
