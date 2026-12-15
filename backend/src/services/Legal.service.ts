import { LegalRepository } from "../repositories/Legal.repository"
import { OwnerRepository } from "../repositories/user/owner/Owner.repository"
import { TOwnerSessionQuery } from "../types/user/user.types"
import { TLegalVersion, TLegalVersions, TLegalVersionsCache } from "../types/legal/legal.types"

const CACHE_TTL_MS = 10 * 60 * 1000

let cache: TLegalVersionsCache | null = null

const findCurrent = (versions: TLegalVersion[]) => {
    const now = new Date()
    return versions.find(version => version.publishedAt <= now) ?? null
}

export class LegalService {

    static async getCurrentVersionIds() {
        const { privacyNotices, termsOfService } = await LegalService.getVersions()

        const privacyNotice = findCurrent(privacyNotices)
        if (!privacyNotice) throw new Error("No hay un aviso de privacidad vigente")

        const terms = findCurrent(termsOfService)
        if (!terms) throw new Error("No hay términos y condiciones vigentes")

        return { privacyNoticeId: privacyNotice.id, termsOfServiceId: terms.id }
    }

    static async hasPendingLegal(owner: TOwnerSessionQuery) {
        const { privacyNoticeId, termsOfServiceId } = await LegalService.getCurrentVersionIds()

        return owner.privacyNoticeId !== privacyNoticeId || owner.termsOfServiceId !== termsOfServiceId
    }

    static async acceptLegal(ownerId: TOwnerSessionQuery['id']) {
        const { privacyNoticeId, termsOfServiceId } = await LegalService.getCurrentVersionIds()

        await OwnerRepository.acceptLegal(ownerId, privacyNoticeId, termsOfServiceId)
    }

    // --- Lectura pública ---

    static async getCurrentPrivacyNotice() {
        const { privacyNoticeId } = await LegalService.getCurrentVersionIds()
        const privacyNotice = await LegalRepository.getPrivacyNoticeQuery(privacyNoticeId)

        if (!privacyNotice) throw new Error(`El aviso de privacidad ${privacyNoticeId} está en la caché pero no en la base`)

        return privacyNotice
    }

    static async getCurrentTermsOfService() {
        const { termsOfServiceId } = await LegalService.getCurrentVersionIds()
        const termsOfService = await LegalRepository.getTermsOfServiceQuery(termsOfServiceId)

        if (!termsOfService) throw new Error(`Los términos ${termsOfServiceId} están en la caché pero no en la base`)

        return termsOfService
    }

    // --- Caché ---

    private static getVersions() {
        if (!cache || Date.now() - cache.loadedAt > CACHE_TTL_MS) {
            const versions = LegalService.loadVersions()
            cache = { versions, loadedAt: Date.now() }

            // Si la consulta falla, se olvida para que la siguiente petición lo intente otra vez
            versions.catch(() => {
                if (cache?.versions === versions) cache = null
            })
        }

        return cache.versions
    }

    private static async loadVersions(): Promise<TLegalVersions> {
        const [privacyNotices, termsOfService] = await Promise.all([
            LegalRepository.findAllPrivacyNotices(),
            LegalRepository.findAllTermsOfService()
        ])

        const toVersion = (row: TLegalVersion): TLegalVersion => ({ id: row.id, publishedAt: row.publishedAt })

        return {
            privacyNotices: privacyNotices.map(toVersion),
            termsOfService: termsOfService.map(toVersion)
        }
    }

}
