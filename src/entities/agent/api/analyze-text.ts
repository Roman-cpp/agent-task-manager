'use server';
import { prisma } from '@/src/shared/db/prisma';
import Anthropic from '@anthropic-ai/sdk';

export async function analyzeText(description: string): Promise<boolean> {
  const prompt = `Ты помощник, который разбирает записи рабочих встреч и выделяет из них задачи.

Я пришлю текст встречи в тегах <meeting>. Составь по нему короткий итог и верни его в виде JSON с двумя полями:

- "talk": строка из одного-двух предложений с главными договорённостями и общими сроками.
- "tasks": массив строк, каждая в формате «Имя — что сделать.».

Правила:
- Бери только то, что есть в тексте. Не придумывай задачи, исполнителей и сроки.
- Глагол в задаче ставь в неопределённой форме: «подготовить», «проверить».
- Одна задача — один элемент массива. Если у человека две задачи, сделай два элемента.
- Если исполнитель не назван, напиши «Не назначено — что сделать.».
- Если у задачи есть свой срок, добавь его в конце перед точкой: «Аня — подготовить макет (до среды).».
- Идеи и обсуждения, по которым не принято решение, в задачи не включай.
- Если задач нет, верни пустой массив: "tasks": [].

Формат ответа:
- Верни только валидный JSON, без вступлений, комментариев и Markdown-разметки (без блоков кода).
- Ответ должен начинаться с символа { и заканчиваться символом }.
- Кавычки внутри строк экранируй обратной косой чертой.

<example>
<meeting>
Договорились выпустить первую версию в пятницу. Аня подготовит макет, Борис проверит форму.
</meeting>

{
  "talk": "Команда договорилась выпустить первую версию в пятницу.",
  "tasks": [
    "Аня — подготовить макет.",
    "Борис — проверить форму."
  ]
}
</example>

<meeting>
${description}
</meeting>`;

  const client = new Anthropic({
    baseURL: 'https://app.purpleschool.ru/api-v2/public/ai-proxy/anthropic',
    apiKey: process.env.API_KEY_AGENT,
    defaultHeaders: {
      'x-api-key': process.env.API_KEY_AGENT,
    },
  });

  const agentMessage = await client.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  let meeting = '';

  for (const block of agentMessage.content) {
    if (block.type === 'text') {
      meeting += block.text;
    }
  }
  const result = JSON.parse(meeting);

  const tasks = result.tasks.map((title: string) => ({ description: title }));

  await prisma.meeting.create({
    data: {
      talk: result.talk,
      tasks: {
        create: tasks,
      },
    },
  });

  return true;
}
