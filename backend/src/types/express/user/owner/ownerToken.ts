import { Request } from "express"
import OwnerToken from "../../../../models/user/owner/OwnerToken"

export interface TRequestWithOwnerToken<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    ownerToken: OwnerToken
}
