import { Request } from "express"
import Company from "../../../models/company/Company"

export interface TRequestWithCompany<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    company: Company
}
