import styles from './Card.module.css';

export function Card({ title, children }) {
  return (
    <section className={styles.card}>
      {title && (
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
        </header>
      )}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
