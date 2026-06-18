import { Search } from "lucide-react";
import { useEffect, useState } from "react";

import { api, getErrorMessage } from "../api/client";
import TaskListItem from "../components/TaskListItem";
import { Task, TaskPriority, TaskStatus } from "../types";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [status, setStatus] = useState<TaskStatus | "">("");
  const [priority, setPriority] = useState<TaskPriority | "">("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const response = await api.get<Task[]>("/tasks/", {
          params: {
            status: status || undefined,
            priority: priority || undefined,
            search: search || undefined
          }
        });
        setTasks(response.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [status, priority, search]);

  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Tasks</h2>
          <p className="text-sm text-slate-600">Plan, track and finish work from one focused board.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[180px_180px_260px]">
          <select className="field" value={status} onChange={(event) => setStatus(event.target.value as TaskStatus | "")}>
            <option value="">All statuses</option>
            <option value="todo">Todo</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <select className="field" value={priority} onChange={(event) => setPriority(event.target.value as TaskPriority | "")}>
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={18} />
            <input className="field pl-10" placeholder="Search title" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>
      </section>

      {error && <div className="whitespace-pre-line rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
      {loading ? (
        <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading tasks...</div>
      ) : tasks.length ? (
        <div className="grid gap-3">
          {tasks.map((task) => (
            <TaskListItem key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-semibold text-slate-900">No tasks found</p>
          <p className="mt-1 text-sm text-slate-500">Create a task or adjust the filters.</p>
        </div>
      )}
    </div>
  );
}
