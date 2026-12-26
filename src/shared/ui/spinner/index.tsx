import styles from './spinner.module.css';

export function Spinner() {
  return <span aria-hidden="true" className={styles.spinner} />;
}
