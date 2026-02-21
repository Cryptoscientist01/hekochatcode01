import { prisma } from '@/lib/prisma';
import { summarizeConversation } from './openai';

export async function getMemoryContext(userId: string, companionId: string) {
  const memories = await prisma.memory.findMany({
    where: { userId, companionId },
    orderBy: { createdAt: 'desc' },
    take: 5
  });
  return memories.map((m) => `- ${m.summary}`).join('\n');
}

export async function persistMemorySnapshot(userId: string, companionId: string, dialogue: string) {
  const summary = await summarizeConversation(dialogue);
  if (!summary) return;
  await prisma.memory.create({ data: { userId, companionId, summary } });
}
