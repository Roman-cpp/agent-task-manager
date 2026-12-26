import type { Meeting } from '@/entities/meeting';
import { ConfirmDelete } from '@/shared/ui/confirm-delete';
import { deleteMeeting } from '../api/delete-meeting';

export function DeleteMeetingButton({ meeting }: { meeting: Meeting }) {
  return (
    <ConfirmDelete
      label="Удалить встречу"
      title={`«${meeting.talk}» — вместе со всеми задачами. Отменить удаление нельзя.`}
      onConfirm={async () => {
        await deleteMeeting(meeting.id);
      }}
    />
  );
}
