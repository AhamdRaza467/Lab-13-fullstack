import { useState } from 'react';
import { ClockWidget } from './ClockWidget';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  const [showClock, setShowClock] = useState(true);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.brandTitle}>Study Planner</h1>
          <p className={styles.brandSubtitle}>
            CS-301L Lab 13 &middot; Hooks, Custom Hooks &amp; Context API
          </p>
        </div>

        <div className={styles.controls}>
          <label className={styles.clockToggle}>
            <input
              type="checkbox"
              checked={showClock}
              onChange={(event) => setShowClock(event.target.checked)}
            />
            <span>Show clock</span>
          </label>

          {showClock && <ClockWidget />}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
