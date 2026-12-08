import { memo, useState } from 'react';
import { Button } from './ui/Button';
import styles from './TaskItem.module.css';

export const TaskItem = memo(function TaskItem({
  task,
  onToggle,
  onRemove,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleStartEdit = () => {
    setEditTitle(task.title);
    setEditPriority(task.priority);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  const handleSaveEdit = (event) => {
    event.preventDefault();
    const trimmed = editTitle.trim();
    if (!trimmed) {
      return;
    }
    onEdit(task.id, trimmed, editPriority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className={styles.item}>
        <form className={styles.editForm} onSubmit={handleSaveEdit}>
          <input
            type="text"
            className={styles.editInput}
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            aria-label="Edit task title"
            autoFocus
          />
          <select
            className={styles.editSelect}
            value={editPriority}
            onChange={(event) => setEditPriority(event.target.value)}
            aria-label="Edit task priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <Button type="submit" variant="primary" size="sm">
            Save
          </Button>
          <Button variant="secondary" size="sm" onClick={handleCancelEdit}>
            Cancel
          </Button>
        </form>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <label className={styles.left}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={task.done}
          onChange={() => onToggle(task.id, task.done, task.title)}
        />
        <span className={`${styles.title} ${task.done ? styles.done : ''}`}>
          {task.title}
        </span>
      </label>

      <div className={styles.right}>
        <span className={`${styles.badge} ${styles[task.priority]}`}>
          {task.priority}
        </span>
        <Button variant="secondary" size="sm" onClick={handleStartEdit}>
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onRemove(task.id, task.title)}
        >
          Delete
        </Button>
      </div>
    </li>
  );
});
