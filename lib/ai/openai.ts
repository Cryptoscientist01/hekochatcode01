import OpenAI from 'openai';

export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateCompanionReply(input: {
  systemPrompt: string;
  memoryContext: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
}) {
  return openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.9,
    messages: [
      { role: 'system', content: `${input.systemPrompt}\n\nLong-term memory:\n${input.memoryContext}` },
      ...input.messages
    ]
  });
}

export async function summarizeConversation(dialogue: string) {
  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Summarize user preferences and durable facts in <= 120 words.' },
      { role: 'user', content: dialogue }
    ]
  });
  return res.choices[0]?.message?.content || '';
}

export async function generateImage(prompt: string) {
  const image = await openai.images.generate({ model: 'gpt-image-1', prompt, size: '1024x1024' });
  return image.data[0]?.b64_json;
}

export async function generateVoice(text: string, voice: string) {
  return openai.audio.speech.create({ model: 'gpt-4o-mini-tts', voice: voice as any, input: text });
}
