import type { ComponentPropsWithoutRef } from 'react';
import { Spinner } from '../spinner';
import styles from './button.module.css';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'outline' | 'icon' | 'remove' | 'danger';
  loading?: boolean;
};

export function Button({
  variant = 'outline',
  loading = false,
  disabled,
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <Spinner />}
      {(!loading || variant !== 'icon') && children}
    </button>
  );
}
