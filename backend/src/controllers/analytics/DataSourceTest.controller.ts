import type { NextFunction, Response } from "express"
import { TRequestWithDataSource } from "../../types/express/company/dataSource"
import { DataSourceTestService } from "../../services/analytics/DataSourceTest.service"

export class DataSourceTestController {

    static testConnection = async (req: TRequestWithDataSource, res: Response, next: NextFunction) => {
        try {
            const dataSource = await DataSourceTestService.testConnection(req.dataSource)
            const message = dataSource.lastError ? "La conexión falló" : "Conexión correcta"
            return res.status(200).json({ status: "success", message, dataSource })
        } catch (error) {
            next(error)
        }
    }
}
