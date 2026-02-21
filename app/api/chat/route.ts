import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth/guard';
import { getMemoryContext, persistMemorySnapshot } from '@/lib/ai/memory';
import { generateCompanionReply } from '@/lib/ai/openai';
import { assertRateLimit } from '@/lib/security';

export async function POST(req: NextRequest) {
  const { userId } = await requireAuth(req);
  const { companionId, content } = await req.json();
  await assertRateLimit(`chat:${userId}`, 120, 60);

  const subscription = await prisma.subscription.findFirst({ where: { userId, status: 'ACTIVE' }, orderBy: { createdAt: 'desc' } });
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  const freeLimit = 20;
  if (!subscription && user.dailyMessageCount >= freeLimit) {
    return NextResponse.json({ error: 'Daily free limit reached' }, { status: 402 });
  }

  const companion = await prisma.companion.findUniqueOrThrow({ where: { id: companionId } });
  await prisma.message.create({ data: { userId, companionId, role: 'user', content } });

  const history = await prisma.message.findMany({ where: { userId, companionId }, orderBy: { createdAt: 'asc' }, take: 20 });
  const completion = await generateCompanionReply({
    systemPrompt: companion.systemPrompt,
    memoryContext: await getMemoryContext(userId, companionId),
    messages: history.map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }))
  });

  const reply = completion.choices[0]?.message?.content || '...';
  await prisma.message.create({ data: { userId, companionId, role: 'assistant', content: reply } });
  await prisma.user.update({ where: { id: userId }, data: { dailyMessageCount: { increment: 1 } } });

  if (history.length % 8 === 0) {
    const dialogue = history.map((h) => `${h.role}: ${h.content}`).join('\n');
    await persistMemorySnapshot(userId, companionId, dialogue);
  }

  return NextResponse.json({ reply });
}
