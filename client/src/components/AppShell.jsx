import { ClipboardList, LayoutDashboard, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function AppShell({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">Avidus Tasks</div>
          <nav>
            <NavLink to="/tasks">
              <ClipboardList size={18} />
              Tasks
            </NavLink>
            {user?.role === "Admin" ? (
              <NavLink to="/admin">
                <LayoutDashboard size={18} />
                Admin
              </NavLink>
            ) : null}
          </nav>
        </div>
        <button className="ghost-button" type="button" onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">{user?.role}</span>
            <h1>{user?.name}</h1>
          </div>
          <span className={`status-pill ${user?.status?.toLowerCase()}`}>{user?.status}</span>
        </header>
        {children}
      </main>
    </div>
  );
}

