import Owner from '../../../models/user/owner/Owner'
import { TOwnerSessionQuery } from '../../../types/user/user.types'

export class OwnerRepository {

    static async getSessionByIdQuery(id: Owner['id']) {
        const owner = await Owner.findByPk(id, {
            attributes: ['id', 'companyId', 'isActive', 'tokenVersion', 'privacyNoticeId', 'termsOfServiceId']
        })

        return owner?.get({ plain: true }) as TOwnerSessionQuery | undefined
    }

    static async acceptLegal(id: Owner['id'], privacyNoticeId: Owner['privacyNoticeId'], termsOfServiceId: Owner['termsOfServiceId']) {
        const now = new Date()

        await Owner.update(
            { privacyNoticeId, privacyAcceptedAt: now, termsOfServiceId, termsAcceptedAt: now },
            { where: { id } }
        )
    }

}
