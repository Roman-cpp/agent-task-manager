import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { Plus } from '@gravity-ui/icons';
import { getMeetings } from '@/entities/meeting/server';
import { MeetingsList } from '@/widgets/meetings-list';
import shared from '@/shared/ui/workspace.module.css';
import styles from './meetings-page.module.css';

async function MeetingResults() {
  await connection();
  return <MeetingsList meetings={await getMeetings()} />;
}
export function MeetingsPage() {
  return (
    <main className={shared.workspace}>
      <div className={styles.historyHead}>
        <h1>Встречи</h1>
        <Link href="/" className={shared.primary}>
          <Plus aria-hidden />
          Новый анализ
        </Link>
      </div>
      <Suspense fallback={<p>Загрузка...</p>}>
        <MeetingResults />
      </Suspense>
    </main>
  );
}
