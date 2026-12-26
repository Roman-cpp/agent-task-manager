import { prisma } from '@/shared/db';
import type { Meeting } from '../model/types';

export async function getMeetings(): Promise<Meeting[]> {
  const meetings = await prisma.meeting.findMany({
    select: { id: true, talk: true, _count: { select: { tasks: true } } },
    orderBy: { id: 'desc' },
  });
  return meetings.map(({ id, talk, _count }) => ({ id, talk, taskCount: _count.tasks }));
}
