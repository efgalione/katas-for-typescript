export interface Task {
  readonly id: string;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
}

export type CreateTaskInput = Omit<Task, 'id' | 'done'> & {
  done?: boolean;
};

// `Pick` + `Partial` ensures `id` cannot be patched even accidentally.
export type UpdateTaskInput = Partial<Omit<Task, 'id'>>;

export function createTask(id: string, input: CreateTaskInput): Task {
  return {
    id,
    title: input.title,
    done: input.done ?? false,
    priority: input.priority,
  };
}

export function applyTaskUpdate(task: Task, patch: UpdateTaskInput): Task {
  return { ...task, ...patch };
}

export function groupTasksByPriority(
  tasks: readonly Task[],
): Record<Task['priority'], Task[]> {
  const grouped: Record<Task['priority'], Task[]> = {
    low: [],
    medium: [],
    high: [],
  };
  for (const task of tasks) {
    grouped[task.priority].push(task);
  }
  return grouped;
}
