import { TCursorPaginationQueryParams } from "../../common/common.dtos"
import { InvitationStatus } from "../../enums/invitation.enums"

export type TCreateInvitationDto = {
    companyId: number
    recipientNote?: string
}

export type TGetInvitationsQueryParams = TCursorPaginationQueryParams & {
    status?: InvitationStatus
}
