import { useEffect } from 'react';
import { useTasks } from '../context/tasksContext';
import { BackToTop } from './BackToTop';
import { Header } from './Header';
import { MemoTasksDemo } from './MemoTasksDemo';
import { OfflineBanner } from './OfflineBanner';
import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { TaskStats } from './TaskStats';
import styles from './PlannerPage.module.css';

export function PlannerPage() {
  const { tasks } = useTasks();
  const unfinishedCount = tasks.filter((task) => !task.done).length;

  useEffect(() => {
    document.title = unfinishedCount > 0 ? `Planner (${unfinishedCount})` : 'Planner';
  }, [unfinishedCount]);

  return (
    <div className={styles.app}>
      <OfflineBanner />
      <Header />
      <main className={styles.main}>
        <TaskForm />
        <TaskStats />
        <TaskList />
        <MemoTasksDemo />
      </main>
      <BackToTop />
    </div>
  );
}
