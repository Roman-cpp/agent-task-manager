'use client';

import { useId, useState } from 'react';
import { ArrowDownToLine, ChevronDown } from '@gravity-ui/icons';
import { Button, Card, Icon, Loader, Text } from '@gravity-ui/uikit';
import { deleteMeeting, deleteTask, getMeetingTasks, Meeting, Task } from '@/src/entities/meeting';
import { ConfirmDelete } from '@/src/shared/ui-kit';
import { useRouter } from 'next/navigation';

function downloadMeeting(title: string, tasks: Task[]) {
  // переносы строк внутри текста ломают разметку заголовка и списка
  const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
  const list = tasks.length
    ? tasks.map((task) => `- ${oneLine(task.description)}`).join('\n')
    : 'Задач нет';
  const markdown = `# ${oneLine(title)}\n\n## Задачи\n\n${list}\n`;

  const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  // убираем символы, запрещённые в именах файлов
  const fileName = oneLine(title.replace(/[\\/:*?"<>|]/g, ' ')).slice(0, 100);
  link.download = `${fileName || 'meeting'}.md`;
  link.click();
  URL.revokeObjectURL(url);
}

function MeetingCard({ meeting }: { meeting: Meeting }) {
  const [open, setOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [error, setError] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState(false);
  const panelId = useId();
  const router = useRouter();

  async function exportMeeting() {
    setExporting(true);
    setExportError(false);
    try {
      // берём свежие задачи, даже если карточка не раскрывалась
      downloadMeeting(meeting.talk, await getMeetingTasks(meeting.id));
    } catch {
      setExportError(true);
    } finally {
      setExporting(false);
    }
  }

  async function loadTasks() {
    setError(false);
    try {
      // старый список остаётся на экране, пока грузится новый
      setTasks(await getMeetingTasks(meeting.id));
    } catch {
      setError(true);
    }
  }

  function toggle() {
    setOpen(!open);
    if (!open) loadTasks();
  }

  async function onClickdeleteMeeting(meetingId: number) {
    deleteMeeting(meetingId);
    router.push(`/meetings`);
  }

  return (
    <Card view="outlined" className="overflow-hidden">
      <div className="flex items-center gap-2 pr-3">
        {/* кликабельна вся строка, а не только текст */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 border-0 bg-transparent p-4 text-left text-inherit hover:bg-[var(--g-color-base-simple-hover)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--g-color-line-focus)]"
        >
          <Icon
            data={ChevronDown}
            className={`shrink-0 transition-transform motion-reduce:transition-none ${open ? '' : '-rotate-90'}`}
          />
          <Text variant="subheader-2" className="min-w-0 flex-1 break-words">
            {meeting.talk}
          </Text>
          {tasks && (
            <Text color="secondary" className="shrink-0">
              Задач: {tasks.length}
            </Text>
          )}
        </button>

        <Button
          view="flat"
          loading={exporting}
          onClick={exportMeeting}
          title="Скачать в Markdown"
          aria-label={`Скачать встречу «${meeting.talk}» в Markdown`}
        >
          <Icon data={ArrowDownToLine} />
        </Button>

        <ConfirmDelete
          title={`Удалить встречу «${meeting.talk}» и все её задачи?`}
          onConfirm={() => onClickdeleteMeeting(meeting.id)}
        />
      </div>

      {exportError && (
        <div className="px-4 pb-3" role="alert">
          <Text color="danger">Не удалось скачать встречу. Попробуйте ещё раз.</Text>
        </div>
      )}

      {open && (
        <div
          id={panelId}
          className="border-0 border-t border-solid border-[var(--g-color-line-generic)] py-2 pr-3 pl-11"
        >
          {error && (
            <div className="flex flex-wrap items-center gap-3 py-2">
              <Text color="danger">Не удалось загрузить задачи</Text>
              <Button view="outlined" size="s" onClick={loadTasks}>
                Повторить
              </Button>
            </div>
          )}

          {!error && tasks === null && (
            <div className="flex py-2">
              <Loader size="s" />
            </div>
          )}

          {tasks?.length === 0 && (
            <div className="py-2">
              <Text color="secondary">Задач нет</Text>
            </div>
          )}

          {tasks && tasks.length > 0 && (
            <ul className="m-0 list-none p-0">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-3 rounded-md py-1 pl-2 -ml-2 hover:bg-[var(--g-color-base-simple-hover)]"
                >
                  <Text className="min-w-0 break-words">{task.description}</Text>
                  <div className="shrink-0">
                    <ConfirmDelete
                      title={`Удалить задачу «${task.description}»?`}
                      onConfirm={async () => {
                        await deleteTask(task.id);
                        setTasks((prev) => prev?.filter((t) => t.id !== task.id) ?? null);
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Card>
  );
}

export function MeetingsView({ meetings }: { meetings: Meeting[] }) {
  return (
    <div className="mx-auto flex w-full max-w-[600px] flex-col gap-3 px-4 py-6">
      <Text variant="header-1" as="h1">
        Встречи
      </Text>

      {meetings.length === 0 && (
        <Card view="outlined" className="p-6 text-center">
          <Text color="secondary">Встреч пока нет</Text>
        </Card>
      )}

      {meetings.map((meeting) => (
        <MeetingCard key={meeting.id} meeting={meeting} />
      ))}
    </div>
  );
}
