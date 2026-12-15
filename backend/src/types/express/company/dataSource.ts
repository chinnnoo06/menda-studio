import DataSource from "../../../models/company/DataSource"
import { TRequestWithCompany } from "./company"

export interface TRequestWithDataSource<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends TRequestWithCompany<P, ResB, ReqB, Q> {
    dataSource: DataSource
}
