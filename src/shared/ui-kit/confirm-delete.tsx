'use client';

import { useState } from 'react';
import { Button, Dialog, Text } from '@gravity-ui/uikit';

export function ConfirmDelete({
  title,
  onConfirm,
}: {
  title: string;
  onConfirm: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const close = () => {
    setOpen(false);
    setError(false);
  };

  async function confirm() {
    setLoading(true);
    setError(false);
    try {
      await onConfirm();
      close();
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button view="flat-danger" onClick={() => setOpen(true)}>
        Удалить
      </Button>
      <Dialog open={open} onOpenChange={close}>
        <Dialog.Header caption="Подтверждение" />
        <Dialog.Body>
          <Text>{title}</Text>
          {error && <Text color="danger"> Не удалось удалить</Text>}
        </Dialog.Body>
        <Dialog.Footer
          textButtonApply="Удалить"
          textButtonCancel="Отмена"
          onClickButtonApply={confirm}
          onClickButtonCancel={close}
          loading={loading}
        />
      </Dialog>
    </>
  );
}
