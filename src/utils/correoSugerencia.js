// Arma el correo que recibe el equipo de GuíaPráctica con cada sugerencia.
// El HTML usa tablas y estilos en línea porque los clientes de correo
// (Gmail, Outlook) ignoran las hojas de estilo y el CSS moderno.

const MORADO = '#7a1c79';
const TEXTO = '#2b1f2b';
const TEXTO_SUAVE = '#6b5f6b';
const BORDE = '#eee5ee';
const FONDO = '#f6f1f6';
const FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

// Color de la etiqueta según el tipo de sugerencia.
const ETIQUETAS = {
    Error: { texto: 'Algo está mal', fondo: '#fdecec', color: '#b42318' },
    'Falta información': { texto: 'Falta información', fondo: '#fef4e6', color: '#b54708' },
    Idea: { texto: 'Tengo una idea', fondo: '#f4e8f4', color: MORADO },
};
const ETIQUETA_POR_DEFECTO = { texto: 'Sin tipo', fondo: '#f1eef1', color: TEXTO_SUAVE };

const escapar = (valor) =>
    String(valor)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const fechaPanama = (fecha) =>
    new Intl.DateTimeFormat('es-PA', {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: 'America/Panama',
    }).format(fecha);

/**
 * @param {{ tipo: string, title: string, description: string, email: string, facultad: string, fecha?: Date }} datos
 * @returns {{ subject: string, html: string, text: string }}
 */
export function crearCorreoSugerencia({ tipo, title, description, email, facultad, fecha = new Date() }) {
    const etiqueta = ETIQUETAS[tipo] ?? ETIQUETA_POR_DEFECTO;
    const fechaTexto = fechaPanama(fecha);
    const asuntoRespuesta = `Re: ${title}`;
    const mailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(asuntoRespuesta)}`;

    const descripcionHtml = escapar(description).replace(/\r?\n/g, '<br>');

    const fila = (etiquetaFila, valorHtml) => `
        <tr>
            <td style="padding:10px 0;border-top:1px solid ${BORDE};width:96px;vertical-align:top;font-size:13px;color:${TEXTO_SUAVE};">${etiquetaFila}</td>
            <td style="padding:10px 0;border-top:1px solid ${BORDE};vertical-align:top;font-size:14px;color:${TEXTO};">${valorHtml}</td>
        </tr>`;

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapar(title)}</title>
</head>
<body style="margin:0;padding:0;background:${FONDO};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapar(etiqueta.texto)} · ${escapar(facultad)} · ${escapar(description.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${FONDO};">
    <tr>
        <td align="center" style="padding:32px 16px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;font-family:${FUENTE};">
                <tr>
                    <td style="padding:0 4px 14px;font-size:15px;font-weight:700;color:${MORADO};letter-spacing:-0.01em;">GuíaPráctica</td>
                </tr>
                <tr>
                    <td style="background:#ffffff;border-radius:16px;border:1px solid ${BORDE};overflow:hidden;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                            <tr><td style="height:6px;background:${MORADO};font-size:0;line-height:0;">&nbsp;</td></tr>
                            <tr>
                                <td style="padding:28px 28px 8px;">
                                    <p style="margin:0 0 6px;font-size:13px;color:${TEXTO_SUAVE};">Nueva sugerencia · ${escapar(fechaTexto)}</p>
                                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:${etiqueta.fondo};color:${etiqueta.color};font-size:12px;font-weight:600;">${escapar(etiqueta.texto)}</span>
                                    <h1 style="margin:14px 0 0;font-size:22px;line-height:1.3;font-weight:700;color:${MORADO};">${escapar(title)}</h1>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:16px 28px 4px;">
                                    <div style="padding:16px 18px;background:#faf7fa;border-left:3px solid ${MORADO};border-radius:8px;font-size:15px;line-height:1.6;color:${TEXTO};">${descripcionHtml}</div>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:16px 28px 0;">
                                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                        ${fila('Facultad', escapar(facultad))}
                                        ${fila('Estudiante', `<a href="mailto:${escapar(email)}" style="color:${MORADO};text-decoration:underline;">${escapar(email)}</a>`)}
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:20px 28px 28px;">
                                    <a href="${escapar(mailto)}" style="display:inline-block;padding:11px 20px;border-radius:10px;background:${MORADO};color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Responder al estudiante</a>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="padding:16px 4px 0;font-size:12px;line-height:1.5;color:${TEXTO_SUAVE};">
                        Enviado desde el formulario de sugerencias de GuíaPráctica. Si respondes a este correo, la respuesta le llega al estudiante.
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>`;

    const text = [
        `Nueva sugerencia en GuíaPráctica (${fechaTexto})`,
        '',
        `Tipo: ${etiqueta.texto}`,
        `Título: ${title}`,
        `Facultad: ${facultad}`,
        `Estudiante: ${email}`,
        '',
        'Descripción:',
        description,
        '',
        '—',
        'Si respondes a este correo, la respuesta le llega al estudiante.',
    ].join('\n');

    return {
        subject: `[${tipo}] ${title} — ${facultad}`,
        html,
        text,
    };
}
