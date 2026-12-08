import { useEffect, useState } from 'react';
import { formatTime } from '../utils/formatTime';
import styles from './ClockWidget.module.css';

export function ClockWidget() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <span className={styles.clock} aria-live="off">
      {time}
    </span>
  );
}
