import { Request } from "express"
import AdminToken from "../../../../models/user/admin/AdminToken"

export interface TRequestWithAdminToken<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    adminToken: AdminToken
}
