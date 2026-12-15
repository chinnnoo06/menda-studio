import { Request, Response, NextFunction } from "express";
import { param } from "express-validator";
import { HttpError } from "../../utils/error";
import { DataSourceRepository } from "../../repositories/company/DataSource.repository";
import DataSource from "../../models/company/DataSource";
import { DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TRequestWithCompany } from "../../types/express/company/company";

declare global {
    namespace Express {
        interface Request {
            dataSource?: DataSource
        }
    }
}

// PostHog queda fuera de la fase 1: solo se prueban GA4 y Search Console
const TESTABLE_TYPES = [DataSourceType.GA4, DataSourceType.GSC]

export const validateTestableSourceTypeParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("type").isIn(TESTABLE_TYPES).withMessage("Esa fuente no se puede probar").run(req)
    next()
}

export const validateDataSourceExists = async (req: TRequestWithCompany<{ type: DataSourceType }>, res: Response, next: NextFunction) => {
    try {
        const dataSource = await DataSourceRepository.findByCompanyAndType(req.company.id, req.params.type)

        if (!dataSource) throw new HttpError(404, "La empresa no tiene configurada esa fuente")

        req.dataSource = dataSource
        next()
    } catch (error) {
        next(error)
    }
}
