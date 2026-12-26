import { FolderOpen } from '@gravity-ui/icons';
import type { Meeting } from '@/entities/meeting';
import shared from '@/shared/ui/workspace.module.css';
import { MeetingCard } from './meeting-card';
import styles from './meetings-list.module.css';

export function MeetingsList({ meetings }: { meetings: Meeting[] }) {
  return (
    <div className={styles.list}>
      {meetings.length === 0 && (
        <div className={`${shared.panel} ${styles.empty}`}>
          <FolderOpen width={36} height={36} aria-hidden />
          <h2>Встреч пока нет</h2>
          <p>После анализа здесь появится встреча со списком задач.</p>
        </div>
      )}
      {meetings.map((meeting) => (
        <MeetingCard key={meeting.id} meeting={meeting} />
      ))}
    </div>
  );
}
