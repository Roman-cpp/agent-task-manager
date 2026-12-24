'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flex, Text } from '@gravity-ui/uikit';

const links = [
  { href: '/', label: 'Главная' },
  { href: '/meetings', label: 'Встречи' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[var(--g-color-line-generic)]">
      <Flex as="nav" gap="spacing-2" justifyContent="center" className="p-4">
        {links.map(({ href, label }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className="no-underline"
            >
              <Text variant="subheader-2" color={active ? 'brand' : 'secondary'}>
                {label}
              </Text>
            </Link>
          );
        })}
      </Flex>
    </header>
  );
}
