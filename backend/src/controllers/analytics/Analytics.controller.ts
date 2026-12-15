import type { NextFunction, Response } from "express"
import { TRequestWithCompany } from "../../types/express/company/company"
import { TAnalyticsQueryParams } from "../../types/analytics/analytics.dtos"
import { DEFAULT_PERIOD } from "../../utils/periods"
import { SummaryService } from "../../services/analytics/Summary.service"
import { SearchService } from "../../services/analytics/Search.service"
import { VisitsService } from "../../services/analytics/Visits.service"
import { ContactsService } from "../../services/analytics/Contacts.service"
import { BlogService } from "../../services/analytics/Blog.service"
import { RealtimeService } from "../../services/analytics/Realtime.service"

// Los mismos controllers para el cliente y para el admin ("Ver como cliente"): solo cambia cómo se llenó req.company
export class AnalyticsController {

    static getSummary = async (req: TRequestWithCompany<{}, {}, {}, TAnalyticsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const summary = await SummaryService.getSummary(req.company.id, req.query.period ?? DEFAULT_PERIOD)
            return res.status(200).json({ status: "success", summary })
        } catch (error) {
            next(error)
        }
    }

    static getSearch = async (req: TRequestWithCompany<{}, {}, {}, TAnalyticsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const search = await SearchService.getSearch(req.company.id, req.query.period ?? DEFAULT_PERIOD)
            return res.status(200).json({ status: "success", search })
        } catch (error) {
            next(error)
        }
    }

    static getVisits = async (req: TRequestWithCompany<{}, {}, {}, TAnalyticsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const visits = await VisitsService.getVisits(req.company.id, req.query.period ?? DEFAULT_PERIOD)
            return res.status(200).json({ status: "success", visits })
        } catch (error) {
            next(error)
        }
    }

    static getContacts = async (req: TRequestWithCompany<{}, {}, {}, TAnalyticsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const contacts = await ContactsService.getContacts(req.company.id, req.query.period ?? DEFAULT_PERIOD)
            return res.status(200).json({ status: "success", contacts })
        } catch (error) {
            next(error)
        }
    }

    static getBlog = async (req: TRequestWithCompany<{}, {}, {}, TAnalyticsQueryParams>, res: Response, next: NextFunction) => {
        try {
            const blog = await BlogService.getBlog(req.company, req.query.period ?? DEFAULT_PERIOD)
            return res.status(200).json({ status: "success", blog })
        } catch (error) {
            next(error)
        }
    }

    static getRealtime = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const realtime = await RealtimeService.getRealtime(req.company.id)
            return res.status(200).json({ status: "success", realtime })
        } catch (error) {
            next(error)
        }
    }
}
