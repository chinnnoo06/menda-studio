import { transporter } from "../config/nodemailer"
import { FRONTEND_URL } from "../config/env"
import { TEmailRecipient, TEmailTokenData } from "../types/email/email.type"
import { FROM, escapeHtml, renderLayout } from "./layout"

export class AuthEmail {

    static async sendOwnerVerificationEmail(owner: TEmailTokenData, expiresInHours: number) {
        const name = escapeHtml(owner.fullName)
        const link = `${FRONTEND_URL}/verificar-correo?token=${owner.token}`

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Confirma tu correo para activar tu cuenta",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                "Creaste tu cuenta en el panel de Menda Studio. Confirma tu correo para activarla:",
                link,
                "",
                `El enlace vence en ${expiresInHours} horas. Si no fuiste tú, ignora este correo.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Confirma tu correo para activar tu cuenta del panel de Menda Studio.",
                title: "Confirma tu correo",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Creaste tu cuenta en el panel de Menda Studio. Para activarla, confirma que este correo es tuyo.</p>
                    <p style="margin:0;">Después podrás entrar a ver cómo le va a tu sitio web: quién te encuentra, quién llega y quién te contacta.</p>
                `,
                buttonText: "Confirmar mi correo",
                buttonUrl: link,
                footnote: `El enlace vence en ${expiresInHours} horas y solo se puede usar una vez. Si no creaste una cuenta en Menda Studio, ignora este correo.`
            })
        })
    }

    static async sendOwnerPasswordResetEmail(owner: TEmailTokenData, expiresInHours: number) {
        const name = escapeHtml(owner.fullName)
        const expiresIn = expiresInHours === 1 ? "1 hora" : `${expiresInHours} horas`
        const link = `${FRONTEND_URL}/restablecer-contrasena?token=${owner.token}`

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Restablece tu contraseña",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                "Recibimos una solicitud para restablecer la contraseña de tu cuenta de Menda Studio. Crea una nueva aquí:",
                link,
                "",
                `El enlace vence en ${expiresIn}. Si no lo pediste, ignora este correo: tu contraseña no cambiará.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Crea una contraseña nueva para tu cuenta de Menda Studio.",
                title: "Restablece tu contraseña",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Recibimos una solicitud para restablecer la contraseña de tu cuenta de Menda Studio.</p>
                    <p style="margin:0;">Al cambiarla se cerrarán todas tus sesiones abiertas.</p>
                `,
                buttonText: "Crear contraseña nueva",
                buttonUrl: link,
                footnote: `El enlace vence en ${expiresIn} y solo se puede usar una vez. Si no lo pediste, ignora este correo: tu contraseña no cambiará.`
            })
        })
    }

    static async sendOwnerEmailChangeEmail(owner: TEmailTokenData, expiresInHours: number) {
        const name = escapeHtml(owner.fullName)
        const link = `${FRONTEND_URL}/confirmar-correo?token=${owner.token}`

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "Confirma tu nuevo correo",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                "Pediste usar este correo para entrar a tu cuenta de Menda Studio. Confírmalo aquí:",
                link,
                "",
                `El enlace vence en ${expiresInHours} horas. Hasta que lo confirmes, sigues entrando con tu correo actual. Si no fuiste tú, ignora este correo.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Confirma el nuevo correo de tu cuenta de Menda Studio.",
                title: "Confirma tu nuevo correo",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Pediste usar este correo para entrar a tu cuenta de Menda Studio. Hasta que lo confirmes, sigues entrando con tu correo actual.</p>
                    <p style="margin:0;">Al confirmarlo se cerrarán todas tus sesiones y tendrás que entrar con este correo.</p>
                `,
                buttonText: "Confirmar mi nuevo correo",
                buttonUrl: link,
                footnote: `El enlace vence en ${expiresInHours} horas y solo se puede usar una vez. Si no lo pediste, ignora este correo.`
            })
        })
    }

    static async sendOwnerEmailChangedNotice(owner: TEmailRecipient, newEmail: string) {
        const name = escapeHtml(owner.fullName)
        const safeNewEmail = escapeHtml(newEmail)

        await transporter.sendMail({
            from: FROM,
            to: owner.email,
            subject: "El correo de tu cuenta cambió",
            text: [
                `Hola ${owner.fullName}:`,
                "",
                `El correo para entrar a tu cuenta de Menda Studio cambió a ${newEmail}. Ya no podrás entrar con este correo.`,
                "",
                "Si no fuiste tú, contáctanos de inmediato."
            ].join("\n"),
            html: renderLayout({
                preheader: "El correo de tu cuenta de Menda Studio cambió.",
                title: "Tu correo cambió",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">El correo para entrar a tu cuenta de Menda Studio cambió a <strong>${safeNewEmail}</strong>. Ya no podrás entrar con este correo.</p>
                    <p style="margin:0;">Si no fuiste tú, contáctanos de inmediato.</p>
                `,
                buttonText: "Entrar al panel",
                buttonUrl: `${FRONTEND_URL}/iniciar-sesion`,
                footnote: "Si no reconoces este cambio, escríbenos a Menda Studio."
            })
        })
    }

    // --- Administrador ---

    static async sendAdminPasswordResetEmail(admin: TEmailTokenData, expiresInHours: number) {
        const name = escapeHtml(admin.fullName)
        const expiresIn = expiresInHours === 1 ? "1 hora" : `${expiresInHours} horas`
        const link = `${FRONTEND_URL}/admin/restablecer-contrasena?token=${admin.token}`

        await transporter.sendMail({
            from: FROM,
            to: admin.email,
            subject: "Restablece tu contraseña de administrador",
            text: [
                `Hola ${admin.fullName}:`,
                "",
                "Recibimos una solicitud para restablecer la contraseña de tu cuenta de administrador de Menda Studio. Crea una nueva aquí:",
                link,
                "",
                `El enlace vence en ${expiresIn}. Si no lo pediste, ignora este correo: tu contraseña no cambiará.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Crea una contraseña nueva para tu cuenta de administrador.",
                title: "Restablece tu contraseña",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Recibimos una solicitud para restablecer la contraseña de tu cuenta de administrador de Menda Studio.</p>
                    <p style="margin:0;">Al cambiarla se cerrarán todas tus sesiones abiertas.</p>
                `,
                buttonText: "Crear contraseña nueva",
                buttonUrl: link,
                footnote: `El enlace vence en ${expiresIn} y solo se puede usar una vez. Si no lo pediste, ignora este correo: tu contraseña no cambiará.`
            })
        })
    }

    static async sendAdminEmailChangeEmail(admin: TEmailTokenData, expiresInHours: number) {
        const name = escapeHtml(admin.fullName)
        const link = `${FRONTEND_URL}/admin/confirmar-correo?token=${admin.token}`

        await transporter.sendMail({
            from: FROM,
            to: admin.email,
            subject: "Confirma tu nuevo correo de administrador",
            text: [
                `Hola ${admin.fullName}:`,
                "",
                "Pediste usar este correo para entrar a tu cuenta de administrador de Menda Studio. Confírmalo aquí:",
                link,
                "",
                `El enlace vence en ${expiresInHours} horas. Hasta que lo confirmes, sigues entrando con tu correo actual. Si no fuiste tú, ignora este correo.`
            ].join("\n"),
            html: renderLayout({
                preheader: "Confirma el nuevo correo de tu cuenta de administrador.",
                title: "Confirma tu nuevo correo",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">Pediste usar este correo para entrar a tu cuenta de administrador de Menda Studio. Hasta que lo confirmes, sigues entrando con tu correo actual.</p>
                    <p style="margin:0;">Al confirmarlo se cerrarán todas tus sesiones y tendrás que entrar con este correo.</p>
                `,
                buttonText: "Confirmar mi nuevo correo",
                buttonUrl: link,
                footnote: `El enlace vence en ${expiresInHours} horas y solo se puede usar una vez. Si no lo pediste, ignora este correo.`
            })
        })
    }

    static async sendAdminEmailChangedNotice(admin: TEmailRecipient, newEmail: string) {
        const name = escapeHtml(admin.fullName)
        const safeNewEmail = escapeHtml(newEmail)

        await transporter.sendMail({
            from: FROM,
            to: admin.email,
            subject: "El correo de tu cuenta de administrador cambió",
            text: [
                `Hola ${admin.fullName}:`,
                "",
                `El correo para entrar a tu cuenta de administrador de Menda Studio cambió a ${newEmail}. Ya no podrás entrar con este correo.`,
                "",
                "Si no fuiste tú, alguien tiene acceso a tu cuenta."
            ].join("\n"),
            html: renderLayout({
                preheader: "El correo de tu cuenta de administrador cambió.",
                title: "Tu correo cambió",
                body: `
                    <p style="margin:0 0 12px 0;">Hola ${name}:</p>
                    <p style="margin:0 0 12px 0;">El correo para entrar a tu cuenta de administrador de Menda Studio cambió a <strong>${safeNewEmail}</strong>. Ya no podrás entrar con este correo.</p>
                    <p style="margin:0;">Si no fuiste tú, alguien tiene acceso a tu cuenta.</p>
                `,
                buttonText: "Entrar al panel",
                buttonUrl: `${FRONTEND_URL}/admin/iniciar-sesion`,
                footnote: "Si no reconoces este cambio, revisa de inmediato quién tiene acceso a tu cuenta."
            })
        })
    }

}
