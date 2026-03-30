import Link from "next/link";
import { Bot, LogOut, Sparkles } from "lucide-react";
import { NavLinks } from "@/components/nav-links";
import { getOptionalUser } from "@/lib/supabase/server";

export async function DashboardShell({
  heading,
  description,
  children,
}: Readonly<{
  heading: string;
  description?: string;
  children: React.ReactNode;
}>) {
  const user = await getOptionalUser();

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-950 lg:flex">
        <div className="flex flex-col h-full px-4 py-5">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 px-1 py-1 rounded-xl transition hover:bg-slate-800/50"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-400">
              <Sparkles className="size-4" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Creator OS
              </p>
              <p className="text-sm font-semibold text-white leading-none mt-0.5">Creovate</p>
            </div>
          </Link>

          {/* Nav */}
          <NavLinks />

          {/* Spacer */}
          <div className="mt-auto space-y-3 pt-6">
            {/* BYOK hint */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <Bot className="size-3.5" />
                <p className="text-xs font-semibold">Bring your own AI</p>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Free tools are always free. Advanced AI unlocks with your own provider keys.
              </p>
            </div>

            {/* User */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              {user ? (
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-cyan-400/10 text-xs font-bold text-cyan-400">
                    {user.email?.charAt(0).toUpperCase() ?? "U"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-300">
                      {user.email}
                    </p>
                    <p className="text-[10px] text-slate-500">Signed in</p>
                  </div>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition"
                >
                  <LogOut className="size-3.5" />
                  Sign in to sync workspace
                </Link>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <div className="mx-auto max-w-5xl px-6 py-8 lg:px-8 space-y-8">
          {/* Page header */}
          <div className="border-b border-slate-800 pb-6">
            <h1 className="text-2xl font-bold text-white">{heading}</h1>
            {description && (
              <p className="mt-1.5 text-sm text-slate-400">{description}</p>
            )}
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
