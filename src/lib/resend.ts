import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendContactEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactNotification({ name, email, subject, message }: SendContactEmailParams) {
  return resend.emails.send({
    from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
    to: process.env.NOTIFICATION_EMAIL || 'guptarakshit2000@gmail.com',
    subject: `Portfolio Contact: ${subject}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00d4ff;">New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr style="border: 1px solid #333;" />
        <p style="white-space: pre-wrap;">${message}</p>
      </div>
    `,
  });
}

export async function sendContactConfirmation({ name, email }: Pick<SendContactEmailParams, 'name' | 'email'>) {
  return resend.emails.send({
    from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
    to: email,
    subject: 'Thanks for reaching out!',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00d4ff;">Hey ${name}!</h2>
        <p>Thanks for getting in touch. I've received your message and will get back to you as soon as possible.</p>
        <p>Best,<br/>Rakshit Gupta</p>
      </div>
    `,
  });
}
