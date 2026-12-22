'use server';

import { prisma } from '@/src/shared/db/prisma';
import { revalidatePath } from 'next/cache';

export async function deleteMeeting(meetingId: number) {
  if (!Number.isInteger(meetingId)) return;
  await prisma.$transaction([
    prisma.task.deleteMany({ where: { meetingId } }),
    prisma.meeting.deleteMany({ where: { id: meetingId } }),
  ]);
  revalidatePath('/meetings');
}
