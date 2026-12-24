'use server';

import { prisma } from "@/src/shared/db/prisma";

export async function getMeetings() {
  return await prisma.meeting.findMany({
    include: { tasks: true },
    orderBy: { id: 'desc' },
  });
}
