'use server';

import { prisma } from '@/src/shared/db/prisma';
import { revalidatePath } from 'next/cache';

export async function removeMeeting(meetingId: number) {
  await prisma.meeting.delete({
    where: { id: meetingId },
  });
  revalidatePath('/meetings');
}
