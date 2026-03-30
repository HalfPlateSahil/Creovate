import Link from "next/link";
import { Sparkles } from "lucide-react";
import { getOptionalUser } from "@/lib/supabase/server";

export async function SiteHeader() {
  const user = await getOptionalUser();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <div className="flex size-8 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-400">
            <Sparkles className="size-4" />
          </div>
          <span className="text-sm font-bold tracking-tight">Creovate</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {[
            { href: "/tools", label: "Tools" },
            { href: "/dashboard", label: "Dashboard" },
            { href: "/settings", label: "API Keys" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3.5 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          {user ? "My account" : "Sign in"}
        </Link>
      </div>
    </header>
  );
}
