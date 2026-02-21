import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guard';
import { prisma } from '@/lib/prisma';
import { generateImage } from '@/lib/ai/openai';
import { uploadBase64 } from '@/lib/storage/cloudinary';

export async function POST(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const { companionId, prompt } = await req.json();
  const activePlan = await prisma.subscription.findFirst({ where: { userId, status: 'ACTIVE' } });
  if (!activePlan) return NextResponse.json({ error: 'Premium required' }, { status: 402 });

  const base64 = await generateImage(prompt);
  if (!base64) return NextResponse.json({ error: 'Failed generation' }, { status: 500 });
  const imageUrl = await uploadBase64(base64, 'companions/images');

  const image = await prisma.imageGeneration.create({ data: { userId, companionId, prompt, imageUrl } });
  return NextResponse.json(image, { status: 201 });
}
