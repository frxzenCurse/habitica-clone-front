import type { Task, TaskForm } from "../model";

export function mapTaskToForm(task: Task): TaskForm {
  const base = {
    id: task.id,
    title: task.title,
    description: task.description ?? undefined,
    tags: task.tags,
  };

  switch (task.type) {
    case 'todo': {
      return {
        ...base,
        type: 'todo',
        completed: task.completed,
        completeBefore: task.completeBefore ?? undefined,
        checklist: task.checklist,
        collapseChecklist: task.collapseChecklist,
      };
    }
    case 'daily':{
      return {
        ...base,
        type: 'daily',
        checklist: task.checklist,
        collapseChecklist: task.collapseChecklist,
        completed: task.completed,
        streak: task.streak,
        startDate: task.startDate ?? undefined,
        everyX: task.everyX,
        dayOfMonth: task.dayOfMonth ?? undefined,
        weekOfMonth: task.weekOfMonth ?? undefined,
        repeat: task.repeat,
        repeatsOn: task.repeatsOn,
        frequency: task.frequency,
      };
    }
    case 'habit': {
      return {
        ...base,
        type: 'habit',
        up: task.up,
        down: task.down,
        counterDown: task.counterDown,
        counterUp: task.counterUp,
      };
    }
  }
}
