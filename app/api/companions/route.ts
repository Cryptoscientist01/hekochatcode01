import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth/guard';
import { companionSchema } from '@/lib/validators/companion';

export async function GET(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const companions = await prisma.companion.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(companions);
}

export async function POST(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const body = companionSchema.parse(await req.json());
  const companion = await prisma.companion.create({
    data: {
      userId,
      name: body.name,
      avatarUrl: body.avatarUrl,
      voice: body.voice,
      tone: body.tone,
      backstory: body.backstory,
      personalityJson: body.personality,
      systemPrompt: body.systemPrompt
    }
  });
  return NextResponse.json(companion, { status: 201 });
}
