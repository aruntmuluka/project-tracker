"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import Link from "next/link";

const API_URL = "http://127.0.0.1:8000";

type Project = {
  id: number;
  name: string;
  duration: number;
  description: string;
};

export default function Dashboard() {
  const router = useRouter();
  const [me, setMe] = useState<{ name: string; email: string } | null>(null);
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setProjects(await api<Project[]>("/project/"));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => {
    load();
  }, []);
  async function addProject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    try {
      await api("/project/", {
        method: "POST",
        body: JSON.stringify({ name, duration: Number(duration) }),
      });
      setName("");
      setDuration("");
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <form
        onSubmit={addProject}
        className="bg-white rounded shadow p-4 flex gap-2 items-end"
      >
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="border rounded px-3 py-2 w-32"
          type="number"
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />
        <button className="bg-blue-600 text-white rounded px-4 py-2">
          Add project
        </button>
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <ul className="bg-white rounded shadow divide-y">
        {projects.map((p) => (
          <li key={p.id} className="p-4 flex justify-between">
            <Link
              href={`/projects/${p.id}`}
              className="text-blue-700 hover:underline"
            >
              {p.name}
            </Link>
            <span className="text-sm text-gray-500">{p.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
