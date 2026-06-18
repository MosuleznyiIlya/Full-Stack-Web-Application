import { BarChart3, CheckSquare, LogOut, Plus } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../auth/useAuth";

export default function AppLayout() {
  const { user, isAdmin, logout } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition ${
      isActive ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Task Management</p>
            <h1 className="text-xl font-bold text-slate-950">Workspace</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={linkClass}>
              <CheckSquare size={18} />
              Tasks
            </NavLink>
            <NavLink to="/tasks/new" className={linkClass}>
              <Plus size={18} />
              New
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={linkClass}>
                <BarChart3 size={18} />
                Admin
              </NavLink>
            )}
          </nav>
          <div className="flex items-center gap-3">
            <div className="min-w-0 text-right text-sm">
              <p className="truncate font-semibold text-slate-900">{user?.email}</p>
              <p className="text-xs capitalize text-slate-500">{user?.role}</p>
            </div>
            <button className="btn-secondary px-3" onClick={logout} title="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
