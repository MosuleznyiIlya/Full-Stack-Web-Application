import { Save } from "lucide-react";
import { FormEvent, useState } from "react";

import { Task, TaskFormValues } from "../types";

const initialValues: TaskFormValues = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  due_date: ""
};

export default function TaskForm({
  task,
  submitting,
  onSubmit
}: {
  task?: Task;
  submitting: boolean;
  onSubmit: (values: TaskFormValues) => Promise<void>;
}) {
  const [values, setValues] = useState<TaskFormValues>(
    task
      ? {
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          due_date: task.due_date ?? ""
        }
      : initialValues
  );
  const [validationError, setValidationError] = useState("");

  const update = (field: keyof TaskFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!values.title.trim()) {
      setValidationError("Title is required.");
      return;
    }
    setValidationError("");
    await onSubmit({ ...values, title: values.title.trim() });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {validationError && (
        <div className="rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {validationError}
        </div>
      )}
      <div className="space-y-2">
        <label className="label" htmlFor="title">
          Title
        </label>
        <input
          className="field"
          id="title"
          value={values.title}
          onChange={(event) => update("title", event.target.value)}
          maxLength={255}
          required
        />
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          className="field min-h-32 resize-y"
          id="description"
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label className="label" htmlFor="status">
            Status
          </label>
          <select className="field" id="status" value={values.status} onChange={(event) => update("status", event.target.value)}>
            <option value="todo">Todo</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="priority">
            Priority
          </label>
          <select className="field" id="priority" value={values.priority} onChange={(event) => update("priority", event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="due_date">
            Due date
          </label>
          <input className="field" id="due_date" type="date" value={values.due_date} onChange={(event) => update("due_date", event.target.value)} />
        </div>
      </div>
      <button className="btn-primary" disabled={submitting} type="submit">
        <Save size={18} />
        {submitting ? "Saving..." : "Save task"}
      </button>
    </form>
  );
}
