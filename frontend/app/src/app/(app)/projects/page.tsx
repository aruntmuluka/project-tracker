"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import Modal from "@/components/Modal";

type Project = { id: number; name: string; duration: number };
type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  team_id: number;
};
export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [showTask, setShowTask] = useState(false);
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState<"DEV" | "BUG">("DEV");
  const [hoursAsgnd, setHoursAsgnd] = useState("8");
  const [saving, setSaving] = useState(false);

  function openTask() {
    setName("");
    setType("DEV");
    setHoursAsgnd("8");
    setProjectId(projects[0] ? String(projects[0].id) : "");
    setError(null);
    setShowTask(true);
  }

  useEffect(() => {
    api<Project[]>("/project/")
      .then(setProjects)
      .catch((e) => setError(e.message));
    api<User[]>("/users/")
      .then(setUsers)
      .catch((e) => setError(e.message));
  }, []);

  async function createTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      await api("/task/", {
        method: "POST",
        body: JSON.stringify({
          name,
          type,
          status: "CREATED",
          hours_asgnd: Number(hoursAsgnd),
          hours_done: 1,
          project_id: Number(projectId),
        }),
      });
      setShowTask(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Projects</h1>

      <button
        onClick={openTask}
        disabled={projects.length === 0}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        + New task
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <ul className="bg-white rounded shadow divide-y">
        {projects.map((p) => (
          <li key={p.id} className="p-4">
            <Link
              href={`/projects/${p.id}`}
              className="text-blue-700 hover:underline"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>

      <Modal
        open={showTask}
        onClose={() => setShowTask(false)}
        title="New task"
      >
        <form onSubmit={createTask} className="space-y-4">
          <select
            className="w-full rounded border px-3 py-2"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            required
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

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
              value={type}
              onChange={(e) => setType(e.target.value as "DEV" | "BUG")}
            >
              <option value="DEV">DEV</option>
              <option value="BUG">BUG</option>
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
              {saving ? "Saving..." : "Create task"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
