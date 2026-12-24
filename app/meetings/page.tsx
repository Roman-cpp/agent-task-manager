import { Suspense } from 'react';
import { connection } from 'next/server';
import { MeetingsView } from './meetings-view';
import { getMeetings } from '@/src/entities/meeting';

async function MeetingsList() {
  await connection(); // всё ниже выполняется при запросе, а не при сборке

  const meetings = await getMeetings();

  return <MeetingsView meetings={meetings} />;
}

export default function MeetingsPage() {
  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <MeetingsList />
    </Suspense>
  );
}