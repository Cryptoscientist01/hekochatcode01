import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { initializePaystackTransaction } from '@/lib/payments/paystack';
import { prisma } from '@/lib/prisma';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const { email } = await req.json();
  const reference = randomUUID();

  await prisma.subscription.create({ data: { userId, plan: 'PREMIUM', status: 'INACTIVE', paystackReference: reference } });
  const res = await initializePaystackTransaction(email, 1500000, reference);
  return NextResponse.json(res.data);
}
