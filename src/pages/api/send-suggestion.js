import nodemailer from 'nodemailer';

export async function post({ request }) {
    const formData = await request.formData();
    const title = formData.get('title');
    const description = formData.get('description');

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'christianloo0812@gmail.com',
            pass: 'qliu pdwu uctb eyds'
        }
    });

    const mailOptions = {
        from: email,
        to: 'chrisitianloo0812@gmail.com',
        subject: `Nueva sugerencia: ${title}`,
        text: `Descripción: ${description}\nEmail: ${email}`
    };

    try {
        await transporter.sendMail(mailOptions);
        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
    }
}