'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/shared/db';

export async function deleteMeeting(meetingId: number) {
  if (!Number.isInteger(meetingId)) return;
  await prisma.$transaction([
    prisma.task.deleteMany({ where: { meetingId } }),
    prisma.meeting.deleteMany({ where: { id: meetingId } }),
  ]);
  revalidatePath('/meetings');
}
