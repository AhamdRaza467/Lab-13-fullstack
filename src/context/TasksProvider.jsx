import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { TasksContext } from './tasksContext';
import { tasksReducer } from './tasksReducer';

const STORAGE_KEY = 'study-planner-tasks';

const DEFAULT_TASKS = [
  {
    id: 'seed-1',
    title: 'Review React Hooks rules and effect cleanup',
    priority: 'high',
    done: false,
    createdAt: 1700000001000,
  },
  {
    id: 'seed-2',
    title: 'Practice pure reducer patterns with useReducer',
    priority: 'medium',
    done: true,
    createdAt: 1700000002000,
  },
  {
    id: 'seed-3',
    title: 'Summarize Context API memoization notes',
    priority: 'low',
    done: false,
    createdAt: 1700000003000,
  },
];

function loadInitialTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to default tasks when localStorage is unavailable or corrupt.
  }
  return DEFAULT_TASKS;
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadInitialTasks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota or private mode errors.
    }
  }, [tasks]);

  const addTask = useCallback((title, priority) => {
    const id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const newTask = {
      id,
      title,
      priority,
      done: false,
      createdAt: Date.now(),
    };

    dispatch({ type: 'add', task: newTask });
    return newTask;
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'toggle', id });
  }, []);

  const removeTask = useCallback((id) => {
    dispatch({ type: 'remove', id });
  }, []);

  const editTask = useCallback((id, title, priority) => {
    dispatch({ type: 'edit', id, title, priority });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'clearCompleted' });
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      toggleTask,
      removeTask,
      editTask,
      clearCompleted,
    }),
    [tasks, addTask, toggleTask, removeTask, editTask, clearCompleted]
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
