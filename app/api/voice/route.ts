import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { prisma } from '@/lib/prisma';
import { generateVoice } from '@/lib/ai/openai';
import { uploadBase64 } from '@/lib/storage/cloudinary';

export async function POST(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const { companionId, text, voice } = await req.json();
  const activePlan = await prisma.subscription.findFirst({ where: { userId, status: 'ACTIVE' } });
  if (!activePlan) return NextResponse.json({ error: 'Premium required' }, { status: 402 });

  const audio = await generateVoice(text, voice);
  const buffer = Buffer.from(await audio.arrayBuffer());
  const audioUrl = await uploadBase64(buffer.toString('base64'), 'companions/voice');
  const voiceMessage = await prisma.voiceMessage.create({ data: { userId, companionId, text, voice, audioUrl } });
  return NextResponse.json(voiceMessage, { status: 201 });
}
