import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { isSupabaseConfigured } from "@/lib/env";

export default function LoginPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Top bar */}
      <div className="border-b border-slate-800 px-6 py-4 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5 text-white">
          <div className="flex size-7 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-400">
            <Sparkles className="size-3.5" />
          </div>
          <span className="text-sm font-bold">Creovate</span>
        </Link>
      </div>

      {/* Center card */}
      <div className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 mb-5">
              <ShieldCheck className="size-7" />
            </div>
            <h1 className="text-2xl font-bold text-white">Welcome to Creovate</h1>
            <p className="mt-2 text-sm text-slate-400">
              Sign in to your account or create a new one.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            {!supabaseReady && (
              <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
                Supabase is not configured. Add your environment variables to enable sign-in.
              </div>
            )}

            <LoginForm />
          </div>

          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-4 text-sm text-slate-400">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">After signing in</p>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-cyan-400 shrink-0" />
                Save your OpenAI, Anthropic, or Gemini keys securely
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-cyan-400 shrink-0" />
                Access AI tools using your own API billing
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-cyan-400 shrink-0" />
                Sync your creator workspace across devices
              </li>
            </ul>
            <Link
              href="/settings"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-cyan-400 transition hover:text-cyan-300"
            >
              Configure API keys
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
