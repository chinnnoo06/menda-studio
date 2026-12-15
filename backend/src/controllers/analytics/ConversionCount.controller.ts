import type { NextFunction, Response } from "express"
import { TRequestWithConversion } from "../../types/express/company/conversionDefinition"
import { ConversionCountService } from "../../services/analytics/ConversionCount.service"

export class ConversionCountController {

    static getLast30DaysCount = async (req: TRequestWithConversion, res: Response, next: NextFunction) => {
        try {
            const count = await ConversionCountService.getLast30DaysCount(req.conversion)
            return res.status(200).json({ status: "success", count })
        } catch (error) {
            next(error)
        }
    }
}
