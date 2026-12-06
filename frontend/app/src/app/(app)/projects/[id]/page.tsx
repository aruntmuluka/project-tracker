"use client";
import { useEffect, useState, use } from "react";
import type { FormEvent, FormEventHandler } from "react";
import { api } from "@/lib/api";
import Modal from "@/components/Modal";

type Task = {
  id: number;
  name: string;
  type: string;
  status: string;
  hours_asgnd: number;
  hours_done: number;
};
type Project = { id: number; name: string; duration: number; tasks?: Task[] };
type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  team_id: number;
};

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [project, setProject] = useState<Project | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [showTask, setShowTask] = useState(false);
  const [projectId, setProjectId] = useState(id);
  const [userId, setUserId] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"IN_PROGRESS" | "CREATED" | "COMPLETED">(
    "CREATED",
  );
  const [hoursAsgnd, setHoursAsgnd] = useState("8");
  const [saving, setSaving] = useState(false);
  const [taskId, setTaskId] = useState("");
  const [task, setTask] = useState<Task | null>(null);

  async function load() {
    try {
      setProject(await api<Project>(`/project/${projectId}`));
    } catch (e) {
      setError((e as Error).message);
    }
  }
  useEffect(() => {
    load();
    api<User[]>("/user/")
      .then(setUsers)
      .catch((e) => setError(e.message));
  }, []);

  async function updateTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await api(`/task/${taskId}`, {
        method: "PATCH",
        body: JSON.stringify({
          name,
          status: status,
          hours_asgnd: Number(hoursAsgnd),
        }),
      });
      setShowTask(false);
      load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    project && (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">{project.name}</h1>
        <table className="w-full bg-white rounded shadow text-sm">
          <thead className="text-left border-b">
            <tr>
              <th className="p-3">Task</th>
              <th>Type</th>
              <th>Status</th>
              <th>Assigned</th>
              <th>Done</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {project.tasks &&
              project.tasks.map((t) => (
                <tr key={t.id} className="border-b last:border-0">
                  <td className="p-3">{t.name}</td>
                  <td>{t.type}</td>
                  <td>{t.status}</td>
                  <td>{t.hours_asgnd}h</td>
                  <td>{t.hours_done}h</td>
                  {/* <button
                    type="button"
                    onClick={() => {
                      setTask(t);
                      setName(t.name);
                      setTaskId(t.id.toString());
                      setStatus(
                        t.status as "IN_PROGRESS" | "CREATED" | "COMPLETED",
                      );
                      setProjectId(projectId);
                      setShowTask(true);
                    }}
                    className="rounded border px-4 py-2"
                  >
                    Edit
                  </button> */}
                  <a
                    onClick={() => {
                      setTask(t);
                      setName(t.name);
                      setTaskId(t.id.toString());
                      setStatus(
                        t.status as "IN_PROGRESS" | "CREATED" | "COMPLETED",
                      );
                      setProjectId(projectId);
                      setShowTask(true);
                    }}
                    className="font-medium text-blue-600 underline decoration-transparent transition duration-200 hover:text-blue-800 hover:decoration-inherit"
                  >
                    Edit
                  </a>
                </tr>
              ))}
          </tbody>
        </table>

        <Modal
          open={showTask}
          onClose={() => setShowTask(false)}
          title="New task"
        >
          <form onSubmit={updateTask} className="space-y-4">
            <select
              className="w-full rounded border px-3 py-2"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            >
              {users.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <input
              className="w-full rounded border px-3 py-2"
              placeholder="Task name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <div className="flex gap-2">
              <select
                className="flex-1 rounded border px-3 py-2"
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value as "IN_PROGRESS" | "CREATED" | "COMPLETED",
                  )
                }
              >
                <option value="CREATED">CREATED</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
              <input
                className="w-28 rounded border px-3 py-2"
                type="number"
                min={1}
                max={20}
                value={hoursAsgnd}
                onChange={(e) => setHoursAsgnd(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowTask(false)}
                className="rounded border px-4 py-2"
              >
                Cancel
              </button>
              <button
                disabled={saving}
                className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Update task"}
              </button>
            </div>
          </form>
        </Modal>
      </div>
    )
  );
}
