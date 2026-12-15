import { Request } from "express"
import { TOwnerSessionQuery } from "../../../user/user.types"

export interface TRequestWithOwner<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    owner: TOwnerSessionQuery
}
