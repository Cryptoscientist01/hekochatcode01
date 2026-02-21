import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const hash = crypto.createHmac('sha512', process.env.PAYSTACK_WEBHOOK_SECRET || '').update(raw).digest('hex');
  if (hash !== req.headers.get('x-paystack-signature')) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(raw);
  if (event.event === 'charge.success') {
    const reference = event.data.reference;
    await prisma.subscription.updateMany({
      where: { paystackReference: reference },
      data: {
        status: 'ACTIVE',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        paystackCustomerCode: event.data.customer.customer_code,
        paystackSubscriptionCode: event.data.authorization.authorization_code
      }
    });
  }

  return NextResponse.json({ received: true });
}
