'use server';

import { prisma } from '@/src/shared/db/prisma';
import { revalidatePath } from 'next/cache';

export async function addMeeting(formData: FormData) {
  const talk = String(formData.get('talk') ?? '').trim();
  if (!talk) return;

  await prisma.meeting.create({ data: { talk } });
  revalidatePath('/meetings');
}
