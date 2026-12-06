"use client";

import { useRouter } from "next/navigation";

export default function TopNav() {
  const router = useRouter();
  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-4">
      <span className="font-semibold">Project Tracker</span>
      <button onClick={logout} className="text-sm text-red-600 hover:underline">
        Logout
      </button>
    </header>
  );
}
