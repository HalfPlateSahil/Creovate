"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { KeyRound, LayoutDashboard, LogIn, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tools", label: "Tools", icon: Wrench },
  { href: "/settings", label: "API Keys", icon: KeyRound },
  { href: "/login", label: "Sign in", icon: LogIn },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="mt-6 space-y-1">
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
            )}
          >
            <Icon
              className={cn(
                "size-4 shrink-0",
                isActive ? "text-cyan-400" : "text-slate-500"
              )}
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
