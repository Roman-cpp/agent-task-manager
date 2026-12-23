'use client';

import { useState } from 'react';
import { Button, Card, Text, TextArea } from '@gravity-ui/uikit';
import { analyzeText } from '@/src/entities/agent';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      await analyzeText(text);
      setText('');
      router.push(`/meetings`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card view="outlined" className="w-full max-w-xl p-6">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Text variant="header-1">Текстовая расшифровка разговора</Text>

          <TextArea
            className="h-100"
            value={text}
            onUpdate={setText}
            placeholder="Введите текст..."
            minRows={4}
            maxRows={30}
            size="l"
          />

          <Button type="submit" view="action" size="l" loading={loading} disabled={!text.trim()}>
            Отправить
          </Button>
        </form>
      </Card>
    </main>
  );
}
