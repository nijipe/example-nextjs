import { NextResponse } from 'next/server';
import { nijipe } from '../../../lib/nijipe';

export async function POST(request: Request) {
  const payload = await request.text();
  const signature = request.headers.get('x-nijipe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  try {
    const event = nijipe.webhooks.verify({
      payload,
      signature,
      secret: process.env.NIJIPE_WEBHOOK_SECRET!,
    });

    if (event.type === 'invoice.confirmed') {
      console.log('Payment confirmed for invoice:', event.data.id);
      // Fulfill order here
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid webhook' }, { status: 400 });
  }
}
