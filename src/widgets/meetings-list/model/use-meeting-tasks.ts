import { useState } from 'react';
import { getMeetingTasks, type Task } from '@/entities/task';

export function useMeetingTasks(meetingId: number) {
  const [open, setOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [error, setError] = useState(false);
  async function loadTasks() {
    setError(false);
    try {
      // старый список остаётся на экране, пока грузится новый
      setTasks(await getMeetingTasks(meetingId));
    } catch {
      setError(true);
    }
  }

  function toggle() {
    setOpen(!open);
    if (!open) loadTasks();
  }

  function removeTask(id: number) {
    setTasks((prev) => prev?.filter((task) => task.id !== id) ?? null);
  }
  return { open, tasks, error, toggle, loadTasks, removeTask };
}
