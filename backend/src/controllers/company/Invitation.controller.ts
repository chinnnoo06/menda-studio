import type { NextFunction, Request, Response } from "express"
import { TCreateInvitationDto, TGetInvitationsQueryParams } from "../../types/company/invitation/invitation.dtos";
import { TRequestWithInvitation } from "../../types/express/company/invitation";
import { InvitationService } from "../../services/company/Invitation.service";
import { TRequestWithAdmin } from "../../types/express/user/admin/admin";

export class InvitationController {

    static getInvitations = async (req: Request<{}, {}, {}, TGetInvitationsQueryParams>, res: Response, next: NextFunction) => {
        const limit = 10
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined
        const status = req.query.status

        try {
            const data = await InvitationService.getInvitations(limit, cursor, status)

            return res.status(200).json({ status: "success", ...data });
        } catch (error) {
            next(error)
        }
    }

    static checkInvitation = async (req: Request, res: Response) => {
        return res.status(200).json({
            status: "success",
            message: "Invitación válida"
        });
    }

    static createInvitation = async (req: TRequestWithAdmin<{}, {}, TCreateInvitationDto>, res: Response, next: NextFunction) => {
        try {
            const token = await InvitationService.createInvitation(req.body, req.admin.id)

            return res.status(201).json({
                status: "success",
                message: "Invitación creada",
                token
            });
        } catch (error) {
            next(error)
        }
    }

    static revokeInvitation = async (req: TRequestWithInvitation, res: Response, next: NextFunction) => {
        try {
            await InvitationService.revokeInvitation(req.invitation)

            return res.status(200).json({
                status: "success",
                message: "Invitación revocada"
            });
        } catch (error) {
            next(error)
        }
    }

}
