import PrivacyNotice from "../models/legal/PrivacyNotice"
import TermsOfService from "../models/legal/TermsOfService"
import { TLegalDocumentQuery } from "../types/legal/legal.types"

export class LegalRepository {

    static async findAllPrivacyNotices() {
        return PrivacyNotice.findAll({
            attributes: ['id', 'publishedAt'],
            order: [['publishedAt', 'DESC']]
        })
    }

    static async findAllTermsOfService() {
        return TermsOfService.findAll({
            attributes: ['id', 'publishedAt'],
            order: [['publishedAt', 'DESC']]
        })
    }

    static async getPrivacyNoticeQuery(id: PrivacyNotice['id']): Promise<TLegalDocumentQuery | null> {
        const privacyNotice = await PrivacyNotice.findByPk(id, {
            attributes: ['id', 'version', 'content', 'publishedAt']
        })

        return privacyNotice ? privacyNotice.get({ plain: true }) as TLegalDocumentQuery : null
    }

    static async getTermsOfServiceQuery(id: TermsOfService['id']): Promise<TLegalDocumentQuery | null> {
        const termsOfService = await TermsOfService.findByPk(id, {
            attributes: ['id', 'version', 'content', 'publishedAt']
        })

        return termsOfService ? termsOfService.get({ plain: true }) as TLegalDocumentQuery : null
    }

}
