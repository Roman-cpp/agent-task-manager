import { prisma } from '@/shared/db';

export async function createMeeting(talk: string, tasks: string[]) {
  await prisma.meeting.create({
    data: { talk, tasks: { create: tasks.map((description) => ({ description })) } },
    select: { id: true },
  });
}
