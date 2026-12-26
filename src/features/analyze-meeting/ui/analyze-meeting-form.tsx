'use client';
import { useRef } from 'react';
import { Spinner } from '@/shared/ui/spinner';
import { FileText, Sparkles, TrashBin } from '@gravity-ui/icons';
import shared from '@/shared/ui/workspace.module.css';
import { useAnalyzeMeeting } from '../model/use-analyze-meeting';
import styles from './analyze-meeting-form.module.css';

export function AnalyzeMeetingForm() {
  const { text, loading, error, update, handleSubmit } = useAnalyzeMeeting();
  const field = useRef<HTMLTextAreaElement>(null);

  return (
    <form className={`${shared.panel} ${styles.editor}`} onSubmit={handleSubmit}>
      <div className={styles.editorHead}>
        <label htmlFor="transcript">
          <FileText width={20} height={20} aria-hidden />
          Расшифровка
        </label>
        {text && (
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              update('');
              field.current?.focus();
            }}
          >
            <TrashBin aria-hidden />
            Очистить
          </button>
        )}
      </div>
      <textarea
        id="transcript"
        ref={field}
        value={text}
        readOnly={loading}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }}
        placeholder="Вставьте текст разговора…"
      />
      {error && <p role="alert">Не удалось обработать текст. Попробуйте ещё раз.</p>}
      <div className={styles.editorFoot}>
        <span>Символов: {text.length.toLocaleString('ru-RU')}</span>
        <button className={shared.primary} type="submit" disabled={loading || !text.trim()}>
          {loading ? <Spinner /> : <Sparkles width={19} height={19} aria-hidden />}
          {loading ? 'Анализируем…' : 'Проанализировать'}
        </button>
      </div>
    </form>
  );
}
