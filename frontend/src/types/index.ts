export type Role = "user" | "admin";
export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface User {
  id: number;
  email: string;
  role: Role;
  date_joined?: string;
}

export interface AuthPayload {
  access: string;
  refresh: string;
  user: User;
}

export interface Task {
  id: number;
  owner: number;
  owner_email: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string;
}

export interface AdminStats {
  users_count: number;
  tasks_count: number;
  tasks_by_status: Record<TaskStatus, number>;
}
