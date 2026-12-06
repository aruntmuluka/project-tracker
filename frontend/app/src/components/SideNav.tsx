"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/teams", label: "Teams" },
  { href: "/projects", label: "Projects" },
];

export default function SideNav() {
  const pathname = usePathname();
  return (
    <aside className="w-56 bg-gray-900 text-gray-100 p-4 space-y-1">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`block rounded px-3 py-2 ${pathname.startsWith(l.href) ? "bg-gray-700" : "hover:bg-gray-800"}`}
        >
          {l.label}
        </Link>
      ))}
    </aside>
  );
}
