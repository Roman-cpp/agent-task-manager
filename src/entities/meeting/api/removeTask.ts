'use server';

import { prisma } from '@/src/shared/db/prisma';
import { revalidatePath } from 'next/cache';

export async function removeTask(taskId: number) {
  await prisma.task.delete({
    where: { id: taskId },
  });
  revalidatePath('/meetings');
}
