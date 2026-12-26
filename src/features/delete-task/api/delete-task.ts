'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/shared/db';

export async function deleteTask(taskId: number) {
  if (!Number.isInteger(taskId)) return;
  await prisma.task.deleteMany({ where: { id: taskId } });
  revalidatePath('/meetings');
}
