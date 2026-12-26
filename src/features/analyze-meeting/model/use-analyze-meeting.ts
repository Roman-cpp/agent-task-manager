import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { analyzeMeeting } from '../api/analyze-meeting';

export function useAnalyzeMeeting() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();

  function update(value: string) {
    setError(false);
    setText(value);
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    setLoading(true);
    setError(false);
    try {
      await analyzeMeeting(text);
      setText('');
      router.push('/meetings');
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return { text, loading, error, update, handleSubmit };
}
