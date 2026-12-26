import type { Task } from '@/entities/task';
import { ConfirmDelete } from '@/shared/ui/confirm-delete';
import { deleteTask } from '../api/delete-task';

export function DeleteTaskButton({
  task,
  onDeleted,
}: {
  task: Task;
  onDeleted: (id: number) => void;
}) {
  return (
    <ConfirmDelete
      label="Удалить задачу"
      title={task.description}
      onConfirm={async () => {
        await deleteTask(task.id);
        onDeleted(task.id);
      }}
    />
  );
}
