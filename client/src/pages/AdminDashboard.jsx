import { Activity, BarChart3, ShieldCheck, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { AppShell } from "../components/AppShell.jsx";
import { api } from "../services/api.js";

export function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [logs, setLogs] = useState([]);

  async function loadAdminData() {
    const [analyticsRes, usersRes, tasksRes, logsRes] = await Promise.all([
      api.get("/admin/analytics"),
      api.get("/admin/users"),
      api.get("/admin/tasks"),
      api.get("/admin/activity-logs")
    ]);

    setAnalytics(analyticsRes.data.analytics);
    setUsers(usersRes.data.users);
    setTasks(tasksRes.data.tasks);
    setLogs(logsRes.data.logs);
  }

  useEffect(() => {
    loadAdminData();
  }, []);

  async function updateStatus(userId, status) {
    const { data } = await api.patch(`/admin/users/${userId}/status`, { status });
    setUsers(users.map((user) => (user.id === userId ? data.user : user)));
  }

  async function deleteUser(userId) {
    await api.delete(`/admin/users/${userId}`);
    setUsers(users.filter((user) => user.id !== userId));
  }

  const cards = [
    ["Total users", analytics?.totalUsers ?? 0, Users],
    ["Total tasks", analytics?.totalTasks ?? 0, BarChart3],
    ["Completed", analytics?.completedTasks ?? 0, ShieldCheck],
    ["Pending", analytics?.pendingTasks ?? 0, Activity]
  ];

  return (
    <AppShell>
      <section className="metric-grid">
        {cards.map(([label, value, Icon]) => (
          <article className="metric" key={label}>
            <Icon size={22} />
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </section>

      <section className="grid admin-grid">
        <div className="panel">
          <h2>User Management</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </td>
                    <td>{user.role}</td>
                    <td>
                      <select
                        value={user.status}
                        onChange={(event) => updateStatus(user.id, event.target.value)}
                      >
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </td>
                    <td>
                      <button type="button" title="Delete user" onClick={() => deleteUser(user.id)}>
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <h2>Task Monitoring</h2>
          <div className="task-list compact">
            {tasks.map((task) => (
              <article className="task-card" key={task._id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.createdBy?.name || "Unknown user"}</p>
                </div>
                <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="panel full-span">
          <h2>Activity Logs</h2>
          <div className="log-list">
            {logs.map((log) => (
              <article className="log-row" key={log._id}>
                <span>{log.action.replaceAll("_", " ")}</span>
                <strong>{log.user?.name || "Deleted user"}</strong>
                <time>{new Date(log.createdAt).toLocaleString()}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}

