'use client';
import styles from './export-meeting-button.module.css';
import { useState } from 'react';
import { ArrowDownToLine } from '@gravity-ui/icons';
import { Button } from '@/shared/ui/button';
import type { Meeting } from '@/entities/meeting';
import { getMeetingTasks } from '@/entities/task';
import { downloadFile } from '@/shared/lib/download-file';
import { generateMarkdown } from '../lib/generate-markdown';

export function ExportMeetingButton({ meeting }: { meeting: Meeting }) {
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState(false);
  async function exportMeeting() {
    setExporting(true);
    setExportError(false);
    try {
      // берём свежие задачи, даже если карточка не раскрывалась
      const { markdown, filename } = generateMarkdown(
        meeting.talk,
        await getMeetingTasks(meeting.id),
      );
      downloadFile(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }), filename);
    } catch {
      setExportError(true);
    } finally {
      setExporting(false);
    }
  }

  return (
    <>
      <Button
        variant="icon"
        loading={exporting}
        onClick={exportMeeting}
        title="Скачать в Markdown"
        aria-label={`Скачать встречу «${meeting.talk}» в Markdown`}
      >
        <ArrowDownToLine aria-hidden />
      </Button>
      {exportError && (
        <div className={styles.error} role="alert">
          Не удалось скачать встречу. Попробуйте ещё раз.
        </div>
      )}
    </>
  );
}
