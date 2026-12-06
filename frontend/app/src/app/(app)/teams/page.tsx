'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type TeamUser = { name: string; email: string; role: string };
type Team = { id: number; name: string; description: string | null; users: TeamUser[] };

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Team[]>('/team/').then(setTeams).catch(e => setError(e.message));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Teams</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {teams.map(t => (
          <div key={t.id} className="bg-white rounded shadow p-4">
            <h2 className="font-semibold">{t.name}</h2>
            <p className="text-sm text-gray-500">{t.description}</p>
            <ul className="mt-2 text-sm list-disc pl-5">
              {t.users.map(u => <li key={u.email}>{u.name} ({u.role})</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}