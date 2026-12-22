import { prisma } from '@/src/shared/db/prisma';
import { MeetingsView } from './meetings-view';

export default async function MeetingsPage() {
  const meetings = await prisma.meeting.findMany({
    include: { tasks: true },
    orderBy: { id: 'desc' }, // новые сверху
  });

  return <MeetingsView meetings={meetings} />;
}
