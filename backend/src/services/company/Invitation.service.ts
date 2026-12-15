import { TCreateInvitationDto } from "../../types/company/invitation/invitation.dtos";
import { InvitationRepository } from "../../repositories/company/Invitation.repository";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import { generateUniqueToken } from "../../utils/token";
import { HttpError } from "../../utils/error";
import Invitation from "../../models/company/Invitation";
import { InvitationStatus } from "../../types/enums/invitation.enums";
import { TInvitationQuery } from "../../types/company/invitation/invitation.types";

const INVITATION_EXPIRATION_HOURS = 72

const resolveStatus = (invitation: TInvitationQuery, now: Date): InvitationStatus => {
    if (invitation.usedAt) return InvitationStatus.USED
    if (invitation.revokedAt) return InvitationStatus.REVOKED
    if (invitation.expiresAt <= now) return InvitationStatus.EXPIRED
    return InvitationStatus.PENDING
}

export class InvitationService {

    static async getInvitations(limit: number, cursor?: number, status?: InvitationStatus) {
        const now = new Date()

        const [invitationsList, totalCount] = await Promise.all([
            InvitationRepository.getInvitationsQuery(limit + 1, now, cursor, status),
            InvitationRepository.countInvitations(now, status)
        ])

        const hasMore = invitationsList.length > limit;

        const slicedInvitations = invitationsList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedInvitations[slicedInvitations.length - 1].id : null

        const mappedInvitations = slicedInvitations.map((invitation) => ({
            ...invitation,
            status: resolveStatus(invitation, now)
        }));

        return {
            invitations: mappedInvitations,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async createInvitation(data: TCreateInvitationDto, adminId: Invitation['createdById']) {
        const company = await CompanyRepository.findById(data.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        const { token, hashed } = await generateUniqueToken((hashed) => InvitationRepository.findByTokenHash(hashed))

        await InvitationRepository.create({
            companyId: data.companyId,
            recipientNote: data.recipientNote || null,
            tokenHash: hashed,
            expiresAt: new Date(Date.now() + INVITATION_EXPIRATION_HOURS * 60 * 60 * 1000),
            createdById: adminId
        })

        return token
    }

    static async revokeInvitation(invitation: Invitation) {
        if (invitation.usedAt) throw new HttpError(409, "Esta invitación ya se usó")
        if (invitation.revokedAt) throw new HttpError(409, "Esta invitación ya fue revocada")
        if (invitation.expiresAt <= new Date()) throw new HttpError(409, "Esta invitación ya venció")

        const affectedRows = await InvitationRepository.revoke(invitation.id)

        if (affectedRows === 0) throw new HttpError(409, "Esta invitación ya no está pendiente")
    }

}
