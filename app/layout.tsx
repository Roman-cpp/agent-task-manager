import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import { Providers } from './providers';
import './globals.css';
import { Header } from '@/src/widgets/header';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru">
      <body className="g-root g-root_theme_light">
        <Header />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
