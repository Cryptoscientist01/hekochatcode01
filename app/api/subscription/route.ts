import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const subscription = await prisma.subscription.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(subscription || { status: 'INACTIVE', plan: 'FREE' });
}
