import { TasksProvider } from './context/TasksProvider';
import { ThemeProvider } from './context/ThemeProvider';
import { ToastProvider } from './context/ToastProvider';
import { PlannerPage } from './components/PlannerPage';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <TasksProvider>
          <PlannerPage />
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
