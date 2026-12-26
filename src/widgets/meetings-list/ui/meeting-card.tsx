'use client';
import { useId } from 'react';
import { ChevronDown } from '@gravity-ui/icons';
import { Button } from '@/shared/ui/button';
import { Spinner } from '@/shared/ui/spinner';
import type { Meeting } from '@/entities/meeting';
import { DeleteMeetingButton } from '@/features/delete-meeting';
import { DeleteTaskButton } from '@/features/delete-task';
import { ExportMeetingButton } from '@/features/export-meeting';
import { useMeetingTasks } from '../model/use-meeting-tasks';
import styles from './meetings-list.module.css';

export function MeetingCard({ meeting }: { meeting: Meeting }) {
  const panelId = useId();
  const { open, tasks, error, toggle, loadTasks, removeTask } = useMeetingTasks(meeting.id);
  return (
    <article className={styles.meeting}>
      <div className={styles.row}>
        {/* кликабельна вся строка, а не только текст */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={panelId}
          className={styles.toggle}
        >
          <ChevronDown aria-hidden className={styles.chevron} />
          <span className={styles.title}>{meeting.talk}</span>

          <span className={styles.count}>Задач: {tasks?.length ?? meeting.taskCount}</span>
        </button>
        <ExportMeetingButton meeting={meeting} />
        <DeleteMeetingButton meeting={meeting} />
      </div>
      {open && (
        <div id={panelId} className={styles.panel}>
          {error && (
            <div className={styles.retry}>
              <span role="alert" className={styles.error}>
                Не удалось загрузить задачи
              </span>
              <Button onClick={loadTasks}>Повторить</Button>
            </div>
          )}

          {!error && tasks === null && (
            <div className={styles.status}>
              <span role="status" className={styles.loading}>
                <Spinner />
                Загрузка задач…
              </span>
            </div>
          )}

          {tasks?.length === 0 && (
            <div className={styles.status}>
              <span>Задач нет</span>
            </div>
          )}

          {tasks && tasks.length > 0 && (
            <ol className={styles.tasks}>
              {tasks.map((task) => (
                <li key={task.id} className={styles.task}>
                  <span className={styles.description}>{task.description}</span>
                  <div className={styles.actions}>
                    <DeleteTaskButton task={task} onDeleted={removeTask} />
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </article>
  );
}
