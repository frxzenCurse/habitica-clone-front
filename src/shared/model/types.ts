
export interface Tag {
  id: number,
  name: string,
}

export interface User {
  id: number,
  username: string,
  email: string,
  registrationDate: string,
  tags: Tag[],
  lastCron: string,
  timezone: string,
}

export type TaskTypes = 'todo' | 'daily' | 'habit'

export interface BaseTask {
  id: number,
  title: string,
  description: string | null,
  createdAt: string,
  updatedAt: string,
  tags: Tag[],
  position: number,
}

export interface Todo extends BaseTask {
  type: 'todo',
  checklist: Record<string, boolean>,
  collapseChecklist: boolean,
  completed: boolean,
  completeBefore: string | null,
}

export interface Daily extends BaseTask {
  type: 'daily',
  checklist: Record<string, boolean>,
  collapseChecklist: boolean,
  completed: boolean,
  streak: number,
  startDate: string,
  everyX: number,
  dayOfMonth: number | null,
  weekOfMonth: number | null,
  repeat: string[],
  repeatsOn: string,
  frequency: string,
  isDue: boolean,
  nextDue: string[],
}

export interface Habit extends BaseTask {
  type: 'habit',
  frequency: string,
  up: boolean,
  down: boolean,
  counterDown: number,
  counterUp: number,
}

export type Task = Todo | Daily | Habit

interface BaseStatistics {
  date: string,
  title: string,
}
export interface TaskStatistics extends BaseStatistics {
  type: "todo" | "daily",
  completed: boolean,
}
export interface HabitStatistics extends BaseStatistics {
  type: "habit",
  scoreUp: number,
  scoreDown: number,
}

export type Statistics = TaskStatistics | HabitStatistics

// export 

export interface LoginFormType {
  username: string,
  password: string,
}

export interface RegistrationFormType {
  username: string,
  email: string,
  password: string,
  confirm: string,
  timezone?: string,
}

// Вспомогательный тип: убирает null и делает такие поля опциональными
type NullToOptional<T> = {
  [K in keyof T as null extends T[K] ? never : K]: T[K];
} & {
  [K in keyof T as null extends T[K] ? K : never]?: Exclude<T[K], null>;
};

type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

export type ToForm<
  TEntity,
  TOmit extends keyof TEntity = never,
  TRequired extends keyof NullToOptional<Omit<TEntity, TOmit>> = never,
  TClean = NullToOptional<Omit<TEntity, TOmit>>
> = Prettify<
  Pick<TClean, TRequired> & Partial<Omit<TClean, TRequired>>
>;

// Общие системные поля, которых никогда нет в форме
type SystemFields = 'createdAt' | 'updatedAt';

type RequiredTaskFileds = 'title' | 'type'

export type TodoForm = ToForm<
  Todo,
  SystemFields,
  RequiredTaskFileds
>;

export type DailyForm = ToForm<
  Daily,
  SystemFields,
  RequiredTaskFileds
>;

export type HabitForm = ToForm<
  Habit,
  SystemFields,
  RequiredTaskFileds
>;

export type TaskForm = TodoForm | DailyForm | HabitForm

export interface TagDto {
  id?: number,
  name: string,
}
