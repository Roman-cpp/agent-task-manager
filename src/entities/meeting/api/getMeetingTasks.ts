'use server';

import { prisma } from '@/src/shared/db/prisma';

export async function getMeetingTasks(meetingId: number) {
  if (!Number.isInteger(meetingId)) return [];

  return prisma.task.findMany({
    where: { meetingId },
    select: { id: true, description: true },
  });
}
