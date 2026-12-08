import { useTasks } from '../context/tasksContext';
import { Card } from './ui/Card';
import styles from './TaskStats.module.css';

export function TaskStats() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const pending = total - done;
  const high = tasks.filter((task) => task.priority === 'high').length;
  const medium = tasks.filter((task) => task.priority === 'medium').length;
  const low = tasks.filter((task) => task.priority === 'low').length;

  const stats = [
    { label: 'Total', value: total },
    { label: 'Pending', value: pending },
    { label: 'Done', value: done },
    { label: 'High Priority', value: high },
    { label: 'Medium Priority', value: medium },
    { label: 'Low Priority', value: low },
  ];

  return (
    <Card title="Planner Statistics">
      <div className={styles.grid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
