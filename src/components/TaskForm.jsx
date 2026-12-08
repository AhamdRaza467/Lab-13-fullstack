import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useKeyPress } from '../hooks/useKeyPress';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import styles from './TaskForm.module.css';

export function TaskForm() {
  const { addTask } = useTasks();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [revealedLastAdded, setRevealedLastAdded] = useState('');

  const inputRef = useRef(null);
  const addClicksRef = useRef(0);
  const lastAddedRef = useRef('');

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  useKeyPress('n', focusInput);

  const handleSubmit = (event) => {
    event.preventDefault();
    addClicksRef.current += 1;
    console.log('Add clicked count (ref):', addClicksRef.current);

    const trimmed = title.trim();
    if (!trimmed) {
      focusInput();
      return;
    }

    addTask(trimmed, priority);
    lastAddedRef.current = trimmed;
    setTitle('');
    showToast(`Added task: ${trimmed}`);
    focusInput();
  };

  const handleRevealLastAdded = () => {
    setRevealedLastAdded(lastAddedRef.current || '(none yet)');
  };

  return (
    <Card title="Add Study Task">
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.titleField}>
          <label className={styles.label} htmlFor="new-study-task">
            New task
          </label>
          <input
            ref={inputRef}
            id="new-study-task"
            type="text"
            className={styles.input}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Revise Lecture 7 slides..."
          />
        </div>

        <div className={styles.priorityField}>
          <label className={styles.label} htmlFor="new-task-priority">
            Priority
          </label>
          <select
            id="new-task-priority"
            className={styles.select}
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <Button type="submit" variant="primary" size="md">
          Add
        </Button>
      </form>

      <div className={styles.metaRow}>
        <span>
          Shortcut: press <kbd>n</kbd> outside inputs to focus the New task field.
        </span>
        <div className={styles.refActions}>
          <Button variant="secondary" size="sm" onClick={handleRevealLastAdded}>
            Show last added
          </Button>
          {revealedLastAdded && (
            <span className={styles.lastAdded}>
              Last added: {revealedLastAdded}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
