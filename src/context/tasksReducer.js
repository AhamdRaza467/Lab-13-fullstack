export function tasksReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [action.task, ...state];

    case 'toggle':
      return state.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task
      );

    case 'remove':
      return state.filter((task) => task.id !== action.id);

    case 'edit':
      return state.map((task) =>
        task.id === action.id
          ? { ...task, title: action.title, priority: action.priority }
          : task
      );

    case 'clearCompleted':
      return state.filter((task) => !task.done);

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
