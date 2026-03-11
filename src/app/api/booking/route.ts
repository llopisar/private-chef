import { NextResponse } from 'next/server';
import { bookingRequestSchema } from '@/lib/validation/booking';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = bookingRequestSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { ok: false, message: 'Invalid payload', issues: result.error.flatten() },
        { status: 400 }
      );
    }

    const payload = {
      ...result.data,
      status: 'new',
      receivedAt: new Date().toISOString()
    };

    // Placeholder for CRM/email integration in production.
    console.log('booking_request', payload);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: 'Unexpected error' }, { status: 500 });
  }
}
