'use client';

import { useId, useRef, useState } from 'react';
import { TrashBin } from '@gravity-ui/icons';
import { Button } from '../button';
import styles from './confirm-delete.module.css';

export function ConfirmDelete({
  label,
  title,
  onConfirm,
}: {
  label: string;
  title: string;
  onConfirm: () => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const description = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  function open() {
    setError(false);
    dialog.current?.showModal();
  }

  async function confirm() {
    setLoading(true);
    setError(false);
    try {
      await onConfirm();
      dialog.current?.close();
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        variant="remove"
        title={label}
        aria-label={label}
        aria-haspopup="dialog"
        onClick={open}
      >
        <TrashBin width={18} height={18} aria-hidden />
      </Button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={heading}
        aria-describedby={description}
        onCancel={(event) => {
          if (loading) event.preventDefault();
        }}
      >
        <h2 id={heading}>{label}?</h2>
        <div id={description} className={styles.description}>
          {title}
        </div>
        {error && (
          <div role="alert" className={styles.error}>
            Не удалось удалить. Попробуйте ещё раз.
          </div>
        )}
        <div className={styles.actions}>
          <Button disabled={loading} onClick={() => dialog.current?.close()}>
            Отмена
          </Button>
          <Button variant="danger" loading={loading} onClick={confirm}>
            Удалить
          </Button>
        </div>
      </dialog>
    </>
  );
}
