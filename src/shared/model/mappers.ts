import type { Task, TaskForm } from "./types";

function assignField<T extends object, K extends keyof T>(
  target: T,
  source: Partial<T>,
  key: K
) {
  const value = source[key];
  if (value !== undefined) {
    target[key] = value;
  }
}

export function updateTaskFromForm(task: Task, form: TaskForm): Task {
  const updatedTask = {...task};
  const keys = Object.keys(form) as Array<keyof TaskForm>;

  for (const key of keys) {
    assignField(updatedTask, form, key);
  }

  return updatedTask;
}
