import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api, getErrorMessage } from "../api/client";
import TaskForm from "../components/TaskForm";
import { Task, TaskFormValues } from "../types";

export default function CreateTaskPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: TaskFormValues) => {
    setError("");
    setSubmitting(true);
    try {
      const response = await api.post<Task>("/tasks/", {
        ...values,
        due_date: values.due_date || null
      });
      navigate(`/tasks/${response.data.id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-slate-950">Create task</h2>
        <p className="text-sm text-slate-600">Add the task details and save it to your workspace.</p>
      </div>
      {error && <div className="mb-4 whitespace-pre-line rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
      <TaskForm submitting={submitting} onSubmit={handleSubmit} />
    </section>
  );
}
