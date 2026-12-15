import ConversionDefinition from "../../../models/company/ConversionDefinition"
import { TRequestWithCompany } from "./company"

export interface TRequestWithConversion<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends TRequestWithCompany<P, ResB, ReqB, Q> {
    conversion: ConversionDefinition
}
