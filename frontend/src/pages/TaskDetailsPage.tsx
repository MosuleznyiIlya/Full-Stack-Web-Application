import { ArrowLeft, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { api, getErrorMessage } from "../api/client";
import TaskForm from "../components/TaskForm";
import { Task, TaskFormValues } from "../types";

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTask() {
      setLoading(true);
      setError("");
      try {
        const response = await api.get<Task>(`/tasks/${id}/`);
        setTask(response.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]);

  const handleSubmit = async (values: TaskFormValues) => {
    setSubmitting(true);
    setError("");
    try {
      const response = await api.put<Task>(`/tasks/${id}/`, {
        ...values,
        due_date: values.due_date || null
      });
      setTask(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const deleteTask = async () => {
    if (!window.confirm("Delete this task?")) {
      return;
    }

    setSubmitting(true);
    try {
      await api.delete(`/tasks/${id}/`);
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900" to="/">
            <ArrowLeft size={16} />
            Back to tasks
          </Link>
          <h2 className="text-2xl font-bold text-slate-950">Task details</h2>
        </div>
        {task && (
          <button className="btn-danger" disabled={submitting} onClick={deleteTask} type="button">
            <Trash2 size={18} />
            Delete
          </button>
        )}
      </div>
      {error && <div className="mb-4 whitespace-pre-line rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
      {loading ? <div className="text-sm text-slate-500">Loading task...</div> : task ? <TaskForm task={task} submitting={submitting} onSubmit={handleSubmit} /> : null}
    </section>
  );
}
