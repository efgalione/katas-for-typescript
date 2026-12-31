/*
 * Built-in Utility Types (`Pick`, `Omit`, `Partial`, `Record`, `Required`)
 *
 * Goals:
 * 1. Define a create-task input without `id`, with optional `done`.
 * 2. Define an update input that can change task fields except `id`.
 * 3. Create a task with a default `done` value.
 * 4. Apply an update without mutating the original task.
 * 5. Group tasks by priority.
 *
 * Mental model:
 * - `Pick<T, K>` / `Omit<T, K>` project a subset of properties from `T`.
 * - `Partial<T>` / `Required<T>` toggle optionality (`?`) at the top level.
 * - `Record<K, V>` builds an object type with keys `K` and values `V`.
 *
 * Common interview pitfalls:
 * - `Omit<T, K>` does not constrain `K extends keyof T` (unlike `Pick`), so a
 *   typo in `K` silently does nothing; prefer `Pick` or strict custom `Omit`.
 * - `Partial<T>` is shallow—nested objects are not made partial.
 */

export interface Task {
  readonly id: string;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
}

// TODO: 1. omit `id` from `Task` and make `done` optional
export type CreateTaskInput = Task;

// TODO: 2. allow updating any subset of `title`, `done`, or `priority` (never `id`)
export type UpdateTaskInput = Task;

export function createTask(id: string, input: CreateTaskInput): Task {
  // TODO: 3. build a `Task` defaulting `done` to `false`
  void id;
  void input;
  throw new Error('TODO');
}

export function applyTaskUpdate(task: Task, patch: UpdateTaskInput): Task {
  // TODO: 4. merge `patch` onto `task` without mutating `task`
  void task;
  void patch;
  throw new Error('TODO');
}

export function groupTasksByPriority(
  tasks: readonly Task[],
): Record<Task['priority'], Task[]> {
  // TODO: 5. group tasks into `{ low: [], medium: [], high: [] }`
  void tasks;
  throw new Error('TODO');
}
