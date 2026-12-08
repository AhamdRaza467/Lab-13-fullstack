# Lab 13: Study Planner (`lab13-planner`)

CS-301L: Full Stack Web Development (Lab) — React Hooks, Custom Hooks, and Context API.

## How to Run the Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server on localhost:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run the linter:
   ```bash
   npm run lint
   ```
5. Run the pure reducer check script:
   ```bash
   node scripts/reducer-check.js
   ```

## Component Tree

```text
App
└── ThemeProvider (ThemeContext)
    └── ToastProvider (ToastContext + Toast stack)
        └── TasksProvider (TasksContext via useReducer + localStorage)
            └── PlannerPage (syncs document.title)
                ├── OfflineBanner (uses useOnlineStatus)
                ├── Header
                │   ├── ClockWidget (setInterval + clearInterval cleanup)
                │   └── ThemeToggle (uses useTheme)
                ├── TaskForm (uses useTasks, useToast, useRef, useKeyPress)
                ├── TaskStats (uses useTasks)
                ├── TaskList (uses useTasks, useToast, useDebounce, useLocalStorage)
                │   └── TaskItem (React.memo + inline Edit/Save/Cancel)
                ├── MemoTasksDemo (5,000 tasks filtered/sorted in useMemo)
                └── BackToTop (window scroll listener + cleanup)
```

## Hooks Used

| Hook | Location | Purpose | Used In |
| --- | --- | --- | --- |
| `useState` | React | Local UI state (clock time, scroll visibility, inputs, edit mode, 5,000 demo tasks) | `ClockWidget`, `BackToTop`, `Header`, `TaskForm`, `TaskItem`, `TaskList`, `MemoTasksDemo`, `ToastProvider`, `useLocalStorage`, `useDebounce`, `useOnlineStatus` |
| `useEffect` | React | Intervals, scroll/keyboard/online listeners, `document.title`, `data-theme`, `localStorage` sync, cleanup | `ClockWidget`, `BackToTop`, `PlannerPage`, `TaskForm`, `TasksProvider`, `ThemeProvider`, `ToastProvider`, `useDebounce`, `useOnlineStatus`, `useKeyPress` |
| `useRef` | React | Focuses New task input, tracks Add click count & last added title, stores toast timer IDs | `TaskForm`, `ToastProvider` |
| `useMemo` | React | Memoizes filtering/sorting of 5,000 tasks and stabilizes Context provider values | `MemoTasksDemo`, `TasksProvider`, `ThemeProvider`, `ToastProvider` |
| `useCallback` | React | Stabilizes action handlers passed to `React.memo` children and context consumers | `TaskForm`, `TaskList`, `TasksProvider`, `ThemeProvider`, `ToastProvider`, `useLocalStorage` |
| `useReducer` | React | Pure state transitions for study tasks (`add`, `toggle`, `remove`, `edit`, `clearCompleted`) with lazy `localStorage` load | `TasksProvider` |
| `useContext` | React | Reads Tasks, Theme, and Toast contexts via custom consumer hooks | `tasksContext`, `themeContext`, `toastContext` |
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Syncs state to `localStorage` as JSON with `try/catch` safety | `ThemeProvider`, `TaskList` |
| `useDebounce` | `src/hooks/useDebounce.js` | Delays search query updates by 300 ms to avoid filtering on every keystroke | `TaskList` |
| `useOnlineStatus` | `src/hooks/useOnlineStatus.js` | Subscribes to browser `online`/`offline` events and cleans up listeners | `OfflineBanner` |
| `useKeyPress` | `src/hooks/useKeyPress.js` | Focuses the New task input when `n` is pressed outside form fields | `TaskForm` |

## Task Explanations

### Why `useRef` Is Used Instead of State (Task 2)
In `TaskForm`, `addClicksRef` and `lastAddedRef` hold mutable values (`Add` click count and the most recently added task title) that do not need to trigger a re-render whenever they change. Using `useRef` keeps the values persistent across renders while logging clicks to the Console immediately and copying `lastAddedRef.current` into state only when the user clicks **Show last added**.

### Custom Hooks Summary (Task 4)
- `useLocalStorage(key, initialValue)`: Solves persisting React state as JSON across page reloads while safely handling malformed JSON or blocked storage; used by `ThemeProvider` (theme) and `TaskList` (selected filter).
- `useDebounce(value, delay)`: Solves waiting for the user to pause typing before applying an expensive filter or search state update; used by `TaskList` for the search box (`Searching...` indicator).
- `useOnlineStatus()`: Solves reacting to network loss and recovery by listening to `online`/`offline` browser events; used by `OfflineBanner` to display the red **You are offline** banner.
- `useKeyPress(targetKey, handler)`: Solves adding global keyboard shortcuts cleanly without leaving dangling `keydown` listeners; used by `TaskForm` so pressing `n` focuses the **New task** input.

### `React.memo` and Highlight Updates Observation (Task 5)
When **Highlight updates when components render** is enabled in React DevTools and the **Dark mode / Light mode** button is clicked, `Header` and `ThemeToggle` flash, while `TaskItem` rows do **not** flash because `TaskItem` is wrapped in `React.memo`, receives stable `useCallback` handlers from `TaskList`, does not subscribe to `ThemeContext` (styling uses CSS variables via `data-theme`), and `TasksContext` keeps a memoized value. When one task is toggled or edited, only that changed `TaskItem` re-renders.

## Reflection Questions

1. **Why can Hooks not be called inside conditions or loops? What does React rely on?**
   React tracks Hook state in an internal linked list/array tied to the exact call order on every render of a component. Calling a Hook conditionally or inside a loop shifts that order between renders, causing React to read or overwrite the wrong Hook state.

2. **What is the cleanup function of `useEffect`, and when does it run? Give an example of a bug that appears without it.**
   The cleanup function is the function returned from `useEffect`, and React runs it before re-running the effect for new dependencies and when the component unmounts. Without clearing `setInterval` in `ClockWidget`, hiding and showing the clock repeatedly leaks multiple running timers that attempt to update unmounted state or duplicate Console logs.

3. **What is the difference between `useRef` and `useState`? When would you choose a ref?**
   Updating `useState` schedules a component re-render and keeps state immutable across renders, whereas mutating `ref.current` updates synchronously without causing a re-render. Choose a ref for DOM element access (like `.focus()`), timer IDs, or tracking values that do not need to drive UI re-renders.

4. **When are `useMemo` and `useCallback` not worth using? Why does `React.memo` sometimes not prevent a re-render?**
   They add extra memory and comparison overhead that is unnecessary for cheap calculations or components that always re-render anyway. `React.memo` still re-renders if any prop fails shallow `Object.is` equality (such as an unmemoized inline arrow function or new object literal), or if the component consumes a Context whose value changed.

5. **When do you prefer `useReducer` to `useState`? Why must a reducer be pure?**
   `useReducer` is preferable when multiple related state transitions share one data structure (such as add, toggle, edit, remove, and clear on tasks) and you want predictable, testable transition logic. A reducer must be pure so React can safely call it without side effects, compare previous and next state references, and replay transitions consistently in StrictMode.

6. **What is prop drilling, and how does Context solve it? Why do all consumers re-render when the context value changes, and how do you limit this?**
   Prop drilling is passing data and callbacks through intermediate components that do not need them just to reach deeply nested children; Context lets descendants read shared values directly from the nearest Provider. Every consumer re-renders whenever the Provider's `value` reference changes, which you limit by splitting unrelated contexts (`Tasks`, `Theme`, `Toast`), memoizing context values with `useMemo`, and stabilizing callbacks with `useCallback`.
