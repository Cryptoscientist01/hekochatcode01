import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    include: { subscriptions: { orderBy: { createdAt: 'desc' }, take: 1 } }
  });
  return NextResponse.json(user);
}
