'use client';

import styles from './header.module.css';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ClockArrowRotateLeft, Sparkles } from '@gravity-ui/icons';

const links = [
  { href: '/', label: 'Анализ', Icon: Sparkles },
  { href: '/meetings', label: 'Встречи', Icon: ClockArrowRotateLeft },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.topbar}>
      <div>
        <Link href="/" className={styles.brand}>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="11" fill="#006956" />
            <path
              d="M8 16v5m5-10v14m5-18v22m5-16v10m5-8v4"
              stroke="#adfadd"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          Сводка
        </Link>
        <nav>
          {links.map(({ href, label, Icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
              <Icon aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
