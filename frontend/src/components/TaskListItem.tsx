import { CalendarDays, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Task } from "../types";

const statusClasses = {
  todo: "bg-slate-100 text-slate-700",
  in_progress: "bg-sky-100 text-sky-800",
  done: "bg-emerald-100 text-emerald-800"
};

const priorityClasses = {
  low: "bg-lime-100 text-lime-800",
  medium: "bg-amber-100 text-amber-900",
  high: "bg-rose-100 text-rose-800"
};

export default function TaskListItem({ task }: { task: Task }) {
  return (
    <Link
      to={`/tasks/${task.id}`}
      className="grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 hover:shadow-soft sm:grid-cols-[1fr_auto]"
    >
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-base font-semibold text-slate-950">{task.title}</h3>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[task.status]}`}>
            {task.status.replace("_", " ")}
          </span>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-slate-600">{task.description || "No description"}</p>
        {task.due_date && (
          <p className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <CalendarDays size={14} />
            {task.due_date}
          </p>
        )}
      </div>
      <div className="flex items-center justify-end text-slate-400">
        <ChevronRight size={22} />
      </div>
    </Link>
  );
}
