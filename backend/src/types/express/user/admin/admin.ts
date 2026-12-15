import { Request } from "express"
import { TSessionQuery } from "../../../user/user.types"

export interface TRequestWithAdmin<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    admin: TSessionQuery
}
