import { Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { api, getErrorMessage } from "../api/client";
import { AdminStats, User } from "../types";

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [usersResponse, statsResponse] = await Promise.all([
        api.get<User[]>("/admin/users/"),
        api.get<AdminStats>("/admin/stats/")
      ]);
      setUsers(usersResponse.data);
      setStats(statsResponse.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const deleteUser = async (id: number) => {
    if (!window.confirm("Delete this user and all related tasks?")) {
      return;
    }

    try {
      await api.delete(`/admin/users/${id}/`);
      await load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-950">Admin dashboard</h2>
        <p className="text-sm text-slate-600">Users, task totals and status distribution.</p>
      </section>

      {error && <div className="whitespace-pre-line rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
      {loading ? (
        <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading admin data...</div>
      ) : (
        <>
          <section className="grid gap-3 sm:grid-cols-4">
            <Metric label="Users" value={stats?.users_count ?? 0} />
            <Metric label="Tasks" value={stats?.tasks_count ?? 0} />
            <Metric label="In progress" value={stats?.tasks_by_status.in_progress ?? 0} tone="sky" />
            <Metric label="Done" value={stats?.tasks_by_status.done ?? 0} tone="emerald" />
          </section>
          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
              <Users size={18} className="text-teal-700" />
              <h3 className="font-semibold text-slate-950">Users</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Joined</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="px-4 py-3 font-medium text-slate-900">{user.email}</td>
                      <td className="px-4 py-3 capitalize text-slate-600">{user.role}</td>
                      <td className="px-4 py-3 text-slate-600">{user.date_joined ? new Date(user.date_joined).toLocaleDateString() : "-"}</td>
                      <td className="px-4 py-3 text-right">
                        <button className="btn-secondary px-3 text-rose-700 hover:border-rose-200 hover:bg-rose-50" onClick={() => deleteUser(user.id)} title="Delete user">
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function Metric({ label, value, tone = "teal" }: { label: string; value: number; tone?: "teal" | "sky" | "emerald" }) {
  const tones = {
    teal: "border-teal-200 bg-teal-50 text-teal-900",
    sky: "border-sky-200 bg-sky-50 text-sky-900",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-900"
  };

  return (
    <div className={`rounded-lg border p-4 ${tones[tone]}`}>
      <p className="text-sm font-medium opacity-80">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}
