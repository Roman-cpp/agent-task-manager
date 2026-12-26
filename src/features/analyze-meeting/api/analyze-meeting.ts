'use server';
import { revalidatePath } from 'next/cache';
import { createMeeting } from '@/entities/meeting/server';
import { createAnthropicClient } from '@/shared/api/anthropic';
import { buildPrompt } from '../lib/build-prompt';
import { analysisSchema } from '../model/schema';

export async function analyzeMeeting(description: string) {
  if (typeof description !== 'string' || !description.trim()) throw new Error('Пустая расшифровка');
  const client = createAnthropicClient();
  const prompt = buildPrompt(description);
  const agentMessage = await client.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  let meeting = '';

  for (const block of agentMessage.content) {
    if (block.type === 'text') {
      meeting += block.text;
    }
  }

  const { talk, tasks } = analysisSchema.parse(JSON.parse(meeting));
  await createMeeting(talk, tasks);
  revalidatePath('/meetings');
}
