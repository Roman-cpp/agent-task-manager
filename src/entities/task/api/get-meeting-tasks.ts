'use server';

import { prisma } from '@/shared/db';

import type { Task } from '../model/types';

export async function getMeetingTasks(meetingId: number): Promise<Task[]> {
  if (!Number.isInteger(meetingId)) return [];

  return prisma.task.findMany({
    where: { meetingId },
    select: { id: true, description: true },
  });
}
