import { Request, Response, NextFunction } from "express";
import { query } from "express-validator";
import { AnalyticsPeriod } from "../types/enums/analytics.enums";

export const validateAnalyticsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("period").optional().isIn(Object.values(AnalyticsPeriod)).withMessage("El periodo no es válido").run(req)
    next()
}
