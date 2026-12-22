'use server';

import { prisma } from '@/src/shared/db/prisma';

export async function deleteTask(taskId: number) {
  if (!Number.isInteger(taskId)) return;
  await prisma.task.deleteMany({ where: { id: taskId } });
}
