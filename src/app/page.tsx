import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, KeyRound, Sparkles, WandSparkles, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { creatorSegments } from "@/lib/product";

const features = [
  {
    icon: KeyRound,
    title: "Bring your own AI keys",
    description:
      "Paste your OpenAI, Anthropic, or Gemini API key once. Every advanced AI tool in Creovate routes through your own account — no middleman markup.",
  },
  {
    icon: WandSparkles,
    title: "One interface for everything",
    description:
      "Scripts, captions, hooks, briefs, SEO articles, podcast notes — create all content types from a single synced workspace, not a dozen disconnected tools.",
  },
  {
    icon: Bot,
    title: "Built for every creator type",
    description:
      "YouTubers, podcasters, bloggers, newsletter operators, agencies. Creovate adapts its tool stack to how you actually create.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-24 pb-20 px-6 lg:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.12),transparent)]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-cyan-300">
              <Zap className="size-3" />
              Creator OS — free to start
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Your entire creator
              <br />
              <span className="text-cyan-400">business, one place.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-400 max-w-2xl mx-auto">
              Plan, write, publish, and automate every workflow — with AI that runs on your own API keys. Free tools stay free. Advanced features activate when you&apos;re ready.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Open app
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Sign in free
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {creatorSegments.map((segment) => (
                <span
                  key={segment}
                  className="rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-400"
                >
                  {segment}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-slate-800 py-12 px-6 lg:px-8">
          <div className="mx-auto max-w-5xl grid grid-cols-2 gap-px bg-slate-800 rounded-2xl overflow-hidden sm:grid-cols-4">
            {[
              { label: "Creator tool modules", value: "24+" },
              { label: "Creator types supported", value: "8" },
              { label: "AI providers", value: "3" },
              { label: "Unified dashboard", value: "1" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-900 px-8 py-7 text-center"
              >
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1.5 text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400/70">
                How it works
              </p>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Everything a creator needs, nothing they don&apos;t.
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                  >
                    <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BYOK callout */}
        <section className="pb-24 px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="rounded-2xl border border-cyan-400/20 bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.08),transparent_60%)] bg-slate-900 px-8 py-10">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    <Sparkles className="size-3" />
                    Bring your own key
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-white">
                    No AI subscription required. Ever.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Creators sign in, paste their own provider keys, and Creovate routes advanced features directly through their account. You pay OpenAI — not us.
                  </p>
                  <Link
                    href="/settings"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Configure AI keys
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="space-y-3 text-sm">
                  {[
                    "AES-256-GCM encrypted key storage",
                    "Supabase row-level security",
                    "Zero markup on AI token usage",
                    "OpenAI, Anthropic & Gemini ready",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="size-4 shrink-0 text-cyan-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 lg:px-8">
        <div className="mx-auto max-w-5xl flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-cyan-400" />
            <span className="font-semibold text-slate-300">Creovate</span>
            <span>— Creator Operating System</span>
          </div>
          <p>Built with Next.js + Supabase + BYOK AI</p>
        </div>
      </footer>
    </div>
  );
}
