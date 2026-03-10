import { NextRequest } from 'next/server';
import { apiSuccess, ApiErrors } from '@/lib/api-response';
import { validate } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { contactSchema } from '@/schemas/contact';
import { sendContactNotification, sendContactConfirmation } from '@/lib/resend';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

  const { allowed } = rateLimit(ip, { maxRequests: 3, windowMs: 60_000 });
  if (!allowed) {
    return ApiErrors.rateLimited();
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return ApiErrors.badRequest('Invalid JSON body');
  }

  const result = validate(contactSchema, body);
  if (!result.success || !result.data) {
    return ApiErrors.badRequest('Validation failed', result.errors);
  }

  try {
    await sendContactNotification(result.data);

    sendContactConfirmation({
      name: result.data.name,
      email: result.data.email,
    }).catch(() => {});

    return apiSuccess({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Failed to send email:', error);
    return ApiErrors.serverError('Failed to send message. Please try again later.');
  }
}
