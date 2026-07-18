"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    name: "Dashboard",
    href: "/panel",
    icon: "▦",
    exact: true,
  },
  {
    name: "Brugere",
    href: "/panel/brugere",
    icon: "♟",
  },
  {
    name: "Roller",
    href: "/panel/roller",
    icon: "◆",
  },
  {
    name: "Permissions",
    href: "/panel/permissions",
    icon: "⚿",
  },
  {
    name: "Staff",
    href: "/panel/staff",
    icon: "★",
  },
  {
    name: "Logs",
    href: "/panel/logs",
    icon: "☷",
  },
  {
    name: "Forum",
    href: "/panel/forum",
    icon: "✉",
  },
  {
    name: "Ansøgninger",
    href: "/panel/ansoegninger",
    icon: "▤",
  },
  {
    name: "Indstillinger",
    href: "/panel/indstillinger",
    icon: "⚙",
  },
];

export default function PanelNavigation() {
  const pathname = usePathname();

  return (
    <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
      {menuItems.map((item) => {
        const isActive = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3 py-3 text-sm font-medium transition duration-200 ${
              isActive
                ? "border-green-500/40 bg-green-500/10 text-white shadow-[0_0_25px_rgba(34,197,94,0.12)]"
                : "border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            {isActive && (
              <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.9)]" />
            )}

            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-base transition ${
                isActive
                  ? "border-green-500/30 bg-green-500/10 text-green-400"
                  : "border-white/5 bg-black/30 text-zinc-500 group-hover:border-white/10 group-hover:text-green-400"
              }`}
            >
              {item.icon}
            </span>

            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}