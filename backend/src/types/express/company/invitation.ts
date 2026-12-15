import { Request } from "express"
import Invitation from "../../../models/company/Invitation"

export interface TRequestWithInvitation<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    invitation: Invitation
}
