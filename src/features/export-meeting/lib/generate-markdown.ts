import type { Task } from '@/entities/task';
export function generateMarkdown(title: string, tasks: Task[]) {
  // переносы строк внутри текста ломают разметку заголовка и списка
  const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
  const list = tasks.length
    ? tasks.map((task) => `- ${oneLine(task.description)}`).join('\n')
    : 'Задач нет';
  const markdown = `# ${oneLine(title)}\n\n## Задачи\n\n${list}\n`;

  // убираем символы, запрещённые в именах файлов
  const fileName = oneLine(title.replace(/[\\/:*?"<>|]/g, ' ')).slice(0, 100);
  return { markdown, filename: `${fileName || 'meeting'}.md` };
}
