import Owner from "../../../models/user/owner/Owner";
import { TUpdateOwnerProfileDto } from "../../../types/user/owner/owner.dtos";
import { TOwnerProfileQuery } from "../../../types/user/owner/owner.types";
import { TChangePasswordDto, TRequestEmailChangeDto } from "../../../types/user/user.dtos";
import { TMulterFiles } from "../../../types/multer/multer.types";

// Cuenta del owner (/api/owner). Definido, pendiente de implementar.
export class OwnerService {

    // Perfil: fullName, email, pendingEmail, avatar
    static async getOwnerProfile(ownerId: Owner['id']): Promise<TOwnerProfileQuery> {
        throw new Error("OwnerService.getOwnerProfile: pendiente de implementar")
    }

    // Cambia fullName
    static async updateOwnerProfile(ownerId: Owner['id'], data: TUpdateOwnerProfileDto): Promise<void> {
        throw new Error("OwnerService.updateOwnerProfile: pendiente de implementar")
    }

    // Guarda el avatar nuevo (ya en WebP) y borra el anterior. Si falla, borra el archivo subido
    static async updateOwnerAvatar(ownerId: Owner['id'], files?: TMulterFiles): Promise<void> {
        throw new Error("OwnerService.updateOwnerAvatar: pendiente de implementar")
    }

    // Quita el avatar y borra el archivo
    static async deleteOwnerAvatar(ownerId: Owner['id']): Promise<void> {
        throw new Error("OwnerService.deleteOwnerAvatar: pendiente de implementar")
    }

    // Revisa la contraseña actual, guarda la nueva, incrementa tokenVersion y devuelve un JWT nuevo para esta sesión
    static async changeOwnerPassword(ownerId: Owner['id'], data: TChangePasswordDto): Promise<string> {
        throw new Error("OwnerService.changeOwnerPassword: pendiente de implementar")
    }

    // Revisa la contraseña actual, guarda pendingEmail y manda el enlace (OwnerTokenType.EMAIL_CHANGE) al correo nuevo
    static async requestOwnerEmailChange(ownerId: Owner['id'], data: TRequestEmailChangeDto): Promise<void> {
        throw new Error("OwnerService.requestOwnerEmailChange: pendiente de implementar")
    }

}
