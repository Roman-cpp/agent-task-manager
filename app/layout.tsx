import '@/_app/styles/globals.css';
import { Header } from '@/widgets/header';

export const metadata = { title: 'Сводка — задачи из встреч' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
