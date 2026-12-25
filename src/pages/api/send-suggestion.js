import { Resend } from 'resend';
import { crearCorreoSugerencia } from '../../utils/correoSugerencia.js';

// Este endpoint se ejecuta en el servidor (función de Vercel), no se prerenderiza.
export const prerender = false;

const json = (data, status) =>
    new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });

export async function POST({ request }) {
    const apiKey = import.meta.env.RESEND_API_KEY;
    const to = import.meta.env.SUGGESTIONS_TO_EMAIL;
    const from = import.meta.env.SUGGESTIONS_FROM_EMAIL || 'GuíaPráctica <onboarding@resend.dev>';

    const formData = await request.formData();
    const field = (name) => String(formData.get(name) ?? '').trim();

    // Campo trampa: si viene lleno es un bot. Se responde OK sin enviar nada.
    if (field('website')) {
        return json({ success: true }, 200);
    }

    const title = field('title');
    const description = field('description');
    const email = field('email');
    const facultad = field('facultad').slice(0, 100) || 'Sin especificar';
    const tipo = ['Error', 'Falta información', 'Idea'].includes(field('tipo')) ? field('tipo') : 'Sin tipo';

    if (!title || !description) {
        return json({ success: false, error: 'El título y la descripción son obligatorios.' }, 400);
    }
    if (title.length > 120 || description.length > 2000 || (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))) {
        return json({ success: false, error: 'Datos no válidos.' }, 400);
    }

    if (!apiKey || !to) {
        return json({ success: false, error: 'El servidor de correo no está configurado.' }, 500);
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
        from,
        to,
        ...(email && { replyTo: email }),
        ...crearCorreoSugerencia({ tipo, title, description, email, facultad }),
    });

    if (error) {
        return json({ success: false, error: 'No se pudo enviar la sugerencia.' }, 500);
    }

    return json({ success: true }, 200);
}
