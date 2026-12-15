import { SMTP_USER } from "../config/env"

export const COLORS = {
    seal: "#C4202B",    // principal (colores temporales: se cambian por los de Menda)
    ink: "#211A1C",
    paper: "#FBF9F6",
    bone: "#F1ECE6",
    lead: "#6A6360",
    border: "#DDD5CC",
}

export const FROM = `Menda Studio <${SMTP_USER}>`

export const escapeHtml = (value: string) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

type TLayoutOptions = {
    preheader: string
    title: string
    body: string
    buttonText: string
    buttonUrl: string
    footnote: string
}

// Estructura con tablas y estilos en línea: es lo que respetan Gmail, Outlook y los clientes móviles
export const renderLayout = ({ preheader, title, body, buttonText, buttonUrl, footnote }: TLayoutOptions) => `
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
</head>
<body style="margin:0; padding:0; background:${COLORS.paper};">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0;">${preheader}</div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.paper}; padding:32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; font-family:Arial, Helvetica, sans-serif; color:${COLORS.ink};">

                    <!-- Marca -->
                    <tr>
                        <td style="padding:0 4px 20px 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background:${COLORS.seal}; border-radius:50%; vertical-align:middle;"></span>
                            <span style="font-size:20px; font-weight:bold; letter-spacing:0.5px; vertical-align:middle; color:${COLORS.ink};">&nbsp;Menda Studio</span>
                        </td>
                    </tr>

                    <!-- Tarjeta -->
                    <tr>
                        <td style="background:${COLORS.bone}; border:1px solid ${COLORS.border}; border-top:4px solid ${COLORS.seal}; border-radius:8px; padding:32px 28px;">
                            <h1 style="margin:0 0 16px 0; font-size:22px; line-height:1.3; color:${COLORS.ink};">${title}</h1>

                            <div style="font-size:15px; line-height:1.6; color:${COLORS.ink};">${body}</div>

                            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0;">
                                <tr>
                                    <td style="background:${COLORS.seal}; border-radius:6px;">
                                        <a href="${buttonUrl}" style="display:inline-block; padding:13px 26px; font-size:15px; font-weight:bold; color:#FFFFFF; text-decoration:none;">${buttonText}</a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:0 0 6px 0; font-size:13px; line-height:1.5; color:${COLORS.lead};">
                                Si el botón no funciona, copia y pega este enlace en tu navegador:
                            </p>
                            <p style="margin:0; font-size:13px; line-height:1.5; word-break:break-all;">
                                <a href="${buttonUrl}" style="color:${COLORS.seal};">${buttonUrl}</a>
                            </p>

                            <p style="margin:24px 0 0 0; padding-top:16px; border-top:1px solid ${COLORS.border}; font-size:13px; line-height:1.5; color:${COLORS.lead};">
                                ${footnote}
                            </p>
                        </td>
                    </tr>

                    <!-- Pie -->
                    <tr>
                        <td style="padding:20px 4px 0 4px; font-size:12px; line-height:1.5; color:${COLORS.lead};">
                            Menda Studio · El panel de tu sitio web.<br>
                            Este es un correo automático, no lo respondas.
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`
