import { useCallback, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TaskItem } from './TaskItem';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import styles from './TaskList.module.css';

export function TaskList() {
  const { tasks, toggleTask, removeTask, editTask, clearCompleted } = useTasks();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [filter, setFilter] = useLocalStorage('study-planner-filter', 'all');

  const handleToggle = useCallback(
    (id, wasDone, title) => {
      toggleTask(id);
      showToast(wasDone ? `Reopened: ${title}` : `Completed: ${title}`);
    },
    [toggleTask, showToast]
  );

  const handleRemove = useCallback(
    (id, title) => {
      removeTask(id);
      showToast(`Deleted: ${title}`);
    },
    [removeTask, showToast]
  );

  const handleEdit = useCallback(
    (id, title, priority) => {
      editTask(id, title, priority);
      showToast(`Updated: ${title}`);
    },
    [editTask, showToast]
  );

  const handleClearCompleted = () => {
    clearCompleted();
    showToast('Cleared completed tasks');
  };

  const completedCount = tasks.filter((task) => task.done).length;
  const isSearching = search !== debouncedSearch;
  const normalizedQuery = debouncedSearch.trim().toLowerCase();

  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(normalizedQuery);
    if (!matchesSearch) {
      return false;
    }

    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    if (filter === 'low' || filter === 'medium' || filter === 'high') {
      return task.priority === filter;
    }
    return true;
  });

  return (
    <Card title="Study Tasks">
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <label className={styles.label} htmlFor="planner-search">
            Search tasks
          </label>
          <input
            id="planner-search"
            type="text"
            className={styles.input}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filter by title..."
          />
          {isSearching && <span className={styles.searching}>Searching...</span>}
        </div>

        <div className={styles.filterWrap}>
          <label className={styles.label} htmlFor="planner-filter">
            Filter
          </label>
          <select
            id="planner-filter"
            className={styles.select}
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Pending</option>
            <option value="done">Completed</option>
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>
        </div>

        <Button
          variant="secondary"
          size="sm"
          disabled={completedCount === 0}
          onClick={handleClearCompleted}
        >
          Clear completed ({completedCount})
        </Button>
      </div>

      {visibleTasks.length === 0 ? (
        <p className={styles.empty}>No study tasks match the current filter.</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onRemove={handleRemove}
              onEdit={handleEdit}
            />
          ))}
        </ul>
      )}
    </Card>
  );
}
