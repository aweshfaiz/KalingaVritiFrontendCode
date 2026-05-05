// components/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarItems = [
  { name: "Dashboard", path: "/profile/dashboard" },
  { name: "My Network", path: "/profile/network" },
  { name: "Opportunities", path: "/profile/opportunities" },
  { name: "Messages", path: "/profile/messages" },
  { name: "Settings", path: "/profile/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r p-4">
      <nav className="space-y-2">
        {sidebarItems.map((item, index) => (
          <Link
            key={index}
            href={item.path}
            className={`block px-4 py-2 rounded-lg text-sm ${
              pathname === item.path
                ? "bg-red-700 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
