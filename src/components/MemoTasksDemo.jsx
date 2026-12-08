import { useMemo, useState } from 'react';
import { generateTasks } from '../utils/generateTasks';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import styles from './MemoTasksDemo.module.css';

const PRIORITY_RANK = {
  high: 0,
  medium: 1,
  low: 2,
};

export function MemoTasksDemo() {
  const [tasks] = useState(() => generateTasks(5000));
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [panelHighlight, setPanelHighlight] = useState(false);

  const { totalMatches, visibleItems } = useMemo(() => {
    console.log('filtering...');
    const query = search.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter;
      const matchesTitle = task.title.toLowerCase().includes(query);
      return matchesPriority && matchesTitle;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        const diff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (diff !== 0) return diff;
      }
      return a.title.localeCompare(b.title);
    });

    return {
      totalMatches: sorted.length,
      visibleItems: sorted.slice(0, 50),
    };
  }, [tasks, search, priorityFilter, sortBy]);

  return (
    <Card title="5,000-Task Catalog (useMemo Demo)">
      <div
        className={`${styles.wrapper} ${
          panelHighlight ? styles.highlighted : ''
        }`}
      >
        <div className={styles.controls}>
          <div className={`${styles.field} ${styles.searchField}`}>
            <label className={styles.label} htmlFor="memo-search">
              Search 5,000 tasks
            </label>
            <input
              id="memo-search"
              type="text"
              className={styles.input}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="e.g. Algorithms..."
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="memo-priority">
              Priority
            </label>
            <select
              id="memo-priority"
              className={styles.select}
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="memo-sort">
              Sort by
            </label>
            <select
              id="memo-sort"
              className={styles.select}
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="title">Title</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPanelHighlight((current) => !current)}
          >
            {panelHighlight ? 'Normal panel' : 'Highlight panel'} (unrelated state)
          </Button>
        </div>

        <p className={styles.summary}>
          Showing first {visibleItems.length} of {totalMatches} matching tasks (out
          of {tasks.length} generated). Open the Console: toggling the unrelated
          panel button does not print <code>filtering...</code>.
        </p>

        <ul className={styles.list}>
          {visibleItems.map((task) => (
            <li key={task.id} className={styles.row}>
              <span>{task.title}</span>
              <span className={styles.priorityTag}>{task.priority}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
