import shared from '@/shared/ui/workspace.module.css';
import { AnalyzeMeetingForm } from '@/features/analyze-meeting';
import styles from './home-page.module.css';
export function HomePage() {
  return (
    <main className={shared.workspace}>
      <div className={styles.intro}>
        <h1>Анализ встречи</h1>
        <p>ИИ выделит договорённости и составит список задач по встрече.</p>
      </div>
      <AnalyzeMeetingForm />
    </main>
  );
}
