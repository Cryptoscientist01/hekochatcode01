import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if (auth.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const users = await prisma.user.findMany({ include: { subscriptions: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(users);
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req);
  if (auth.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { userId, isBanned } = await req.json();
  const user = await prisma.user.update({ where: { id: userId }, data: { isBanned } });
  return NextResponse.json(user);
}
