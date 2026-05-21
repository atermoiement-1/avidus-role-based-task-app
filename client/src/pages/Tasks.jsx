import { Check, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { AppShell } from "../components/AppShell.jsx";
import { api } from "../services/api.js";

const emptyTask = { title: "", description: "", status: "Pending" };

export function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [error, setError] = useState("");

  async function loadTasks() {
    const { data } = await api.get("/tasks");
    setTasks(data.tasks);
  }

  useEffect(() => {
    loadTasks().catch(() => setError("Unable to load tasks"));
  }, []);

  async function createTask(event) {
    event.preventDefault();
    const { data } = await api.post("/tasks", form);
    setTasks([data.task, ...tasks]);
    setForm(emptyTask);
  }

  async function toggleTask(task) {
    const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
    const { data } = await api.patch(`/tasks/${task._id}`, { ...task, status: nextStatus });
    setTasks(tasks.map((item) => (item._id === task._id ? data.task : item)));
  }

  async function deleteTask(taskId) {
    await api.delete(`/tasks/${taskId}`);
    setTasks(tasks.filter((task) => task._id !== taskId));
  }

  return (
    <AppShell>
      <section className="grid two-column">
        <form className="panel" onSubmit={createTask}>
          <h2>Create Task</h2>
          {error ? <div className="alert">{error}</div> : null}
          <label>
            Title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              required
            />
          </label>
          <label>
            Description
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              rows="4"
            />
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(event) => setForm({ ...form, status: event.target.value })}
            >
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </label>
          <button className="primary-button" type="submit">
            <Plus size={18} />
            Add task
          </button>
        </form>

        <section className="panel">
          <h2>Tasks</h2>
          <div className="task-list">
            {tasks.map((task) => (
              <article className="task-card" key={task._id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description || "No description"}</p>
                  <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
                </div>
                <div className="icon-row">
                  <button type="button" title="Toggle status" onClick={() => toggleTask(task)}>
                    <Check size={18} />
                  </button>
                  <button type="button" title="Delete task" onClick={() => deleteTask(task._id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </article>
            ))}
            {!tasks.length ? <p className="muted">No tasks yet.</p> : null}
          </div>
        </section>
      </section>
    </AppShell>
  );
}

