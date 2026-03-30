import Link from "next/link";
import {
  Brain,
  CalendarRange,
  Captions,
  CheckCircle2,
  Circle,
  Cpu,
  Heading,
  LineChart,
  MessageSquareQuote,
  Video,
  Wrench,
  ImageIcon,
  WandSparkles,
  FileBox,
  Scissors,
  Youtube,
} from "lucide-react";
import { AIPlayground } from "@/components/ai-playground";
import { DashboardShell } from "@/components/dashboard-shell";
import { toolStats } from "@/lib/product";
import { getStoredProviderKeys, getWorkspaceSnapshot } from "@/lib/supabase/data";
import { cn } from "@/lib/utils";

const UNCONNECTED = new Set(["Not connected", "Unavailable", "Demo mode"]);

export default async function DashboardPage() {
  const snapshot = await getWorkspaceSnapshot();
  const providerKeys = await getStoredProviderKeys();

  const connectedKeys = providerKeys.filter((k) => !UNCONNECTED.has(k.maskedKey));
  const connectedCount = connectedKeys.length;

  const stats = [
    {
      label: "Draft queue",
      value: "12 items",
      detail: "Scheduled and in-progress",
      icon: CalendarRange,
      color: "text-blue-400",
    },
    {
      label: "AI providers",
      value: connectedCount.toString(),
      detail: connectedCount > 0 ? "Active keys connected" : "No keys saved yet",
      icon: Brain,
      color: "text-purple-400",
    },
    {
      label: "Available tools",
      value: `${toolStats.totalTools}`,
      detail: `Across ${toolStats.categories} categories`,
      icon: Wrench,
      color: "text-cyan-400",
    },
    {
      label: "Repurpose ratio",
      value: "1 → 6",
      detail: "Long-form to multi-channel",
      icon: Captions,
      color: "text-emerald-400",
    },
  ];

  return (
    <DashboardShell
      heading="Creator Dashboard"
      description={
        snapshot.user
          ? `Welcome back, ${snapshot.user.email}`
          : "Sign in to sync your workspace and unlock AI features."
      }
    >
      {/* Stats row */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                <Icon className={cn("size-4 opacity-60", stat.color)} />
              </div>
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Creator Tools Grid */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-sm font-semibold text-white mb-4">Simple Tools</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/dashboard/tools/headline-generator" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 transition-transform group-hover:scale-110 group-hover:bg-emerald-400/20">
                  <Heading className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors">Headline Generator</p>
                <p className="text-[11px] text-slate-500 mt-1">Instantly generate high-converting hooks and titles.</p>
              </Link>

              <Link href="/dashboard/tools/caption-studio" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-blue-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400 transition-transform group-hover:scale-110 group-hover:bg-blue-400/20">
                  <MessageSquareQuote className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">Caption Studio</p>
                <p className="text-[11px] text-slate-500 mt-1">Write engaging captions and extract viral keywords.</p>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-sm font-semibold text-white mb-4">Advanced & High AI</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/dashboard/tools/script-builder" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-purple-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-purple-400/10 text-purple-400 transition-transform group-hover:scale-110 group-hover:bg-purple-400/20">
                  <Video className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-purple-400 transition-colors">Video Script Builder</p>
                <p className="text-[11px] text-slate-500 mt-1">Draft structured scripts with hook, body, and CTA.</p>
              </Link>

              <Link href="/dashboard/tools/ai-workbench" className="group relative overflow-hidden rounded-xl border border-cyan-500/30 bg-slate-950 p-4 transition hover:bg-slate-900 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500" />
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-400 transition-transform group-hover:scale-110 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  <Cpu className="size-4.5" />
                </div>
                <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">AI Workbench</p>
                <p className="text-[11px] text-slate-500 mt-1">Pro workspace with dynamic model routing.</p>
              </Link>
              
              <Link href="/dashboard/tools/ai-image-generator" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-pink-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-pink-400/10 text-pink-400 transition-transform group-hover:scale-110 group-hover:bg-pink-400/20">
                  <WandSparkles className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-pink-400 transition-colors">AI Image Generator</p>
                <p className="text-[11px] text-slate-500 mt-1">Generate high-quality images directly in your browser.</p>
              </Link>

              <Link href="/dashboard/tools/youtube-thumbnail-maker" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-red-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500 transition-transform group-hover:scale-110 group-hover:bg-red-500/20">
                  <Youtube className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-red-400 transition-colors">YT Thumbnail Maker (Free)</p>
                <p className="text-[11px] text-slate-500 mt-1">Design and paint over thumbnails with Nano Banana AI.</p>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-sm font-semibold text-white mb-4">Media & Utilities</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/dashboard/tools/image-converter" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-orange-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-400 transition-transform group-hover:scale-110 group-hover:bg-orange-400/20">
                  <ImageIcon className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-orange-400 transition-colors">Image Converter</p>
                <p className="text-[11px] text-slate-500 mt-1">Convert between PNG, JPG, and WebP instantly.</p>
              </Link>
              
              <Link href="/dashboard/tools/pdf-editor" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-orange-500/40 hover:bg-slate-900">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-400 transition-transform group-hover:scale-110 group-hover:bg-orange-400/20">
                  <FileBox className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-orange-400 transition-colors">PDF Editor</p>
                <p className="text-[11px] text-slate-500 mt-1">Merge and manipulate your PDFs securely.</p>
              </Link>

              <Link href="/dashboard/tools/video-editor" className="group rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-orange-500/40 hover:bg-slate-900 sm:col-span-2">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-400 transition-transform group-hover:scale-110 group-hover:bg-orange-400/20">
                  <Scissors className="size-4.5" />
                </div>
                <p className="text-xs font-semibold text-white group-hover:text-orange-400 transition-colors">Video Editor</p>
                <p className="text-[11px] text-slate-500 mt-1">Trim and convert videos fast without cloud uploads.</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Workspace status */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900">
            <div className="px-5 py-4 border-b border-slate-800">
              <h2 className="text-sm font-semibold text-white">Workspace status</h2>
            </div>
            <div className="divide-y divide-slate-800">
              {[
                {
                  label: "Supabase",
                  value: snapshot.supabaseReady ? "Connected" : "Not configured",
                  ok: snapshot.supabaseReady,
                },
                {
                  label: "Auth",
                  value: snapshot.user ? "Signed in" : "Guest",
                  ok: !!snapshot.user,
                },
                {
                  label: "AI providers",
                  value: `${connectedCount} active`,
                  ok: connectedCount > 0,
                },
              ].map(({ label, value, ok }) => (
                <div
                  key={label}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <p className="text-xs text-slate-400">{label}</p>
                  <div className="flex items-center gap-1.5">
                    {ok ? (
                      <CheckCircle2 className="size-3 text-emerald-400" />
                    ) : (
                      <Circle className="size-3 text-slate-600" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        ok ? "text-emerald-400" : "text-slate-500"
                      }`}
                    >
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Provider keys */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900">
            <div className="px-5 py-4 border-b border-slate-800">
              <h2 className="text-sm font-semibold text-white">AI providers</h2>
            </div>
            <div className="divide-y divide-slate-800">
              {connectedKeys.length > 0 ? (
                connectedKeys.map((key) => (
                  <div key={key.provider} className="flex items-center justify-between px-5 py-3.5">
                    <div>
                      <p className="text-xs font-medium capitalize text-white">{key.provider}</p>
                      <p className="text-xs text-slate-500">{key.maskedKey}</p>
                    </div>
                    <CheckCircle2 className="size-3.5 text-emerald-400" />
                  </div>
                ))
              ) : (
                <div className="px-5 py-4 text-xs text-slate-500">
                  No API keys saved.{" "}
                  <a href="/settings" className="text-cyan-400 hover:text-cyan-300">
                    Add keys →
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Growth */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-2 mb-3">
              <LineChart className="size-4 text-emerald-400" />
              <p className="text-xs font-semibold text-white">Growth pulse</p>
            </div>
            <p className="text-xs text-slate-500 leading-5">
              Connect analytics tools to track your content performance and get AI-powered growth insights.
            </p>
            <p className="mt-2 text-[10px] text-slate-600">Coming soon</p>
          </div>
        </div>
      </div>

      {/* AI Playground */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">AI Playground</h2>
            <p className="text-xs text-slate-500 mt-0.5">Free-form AI with model auto-fetch</p>
          </div>
          <Link
            href="/tools/ai-ops/ai-playground"
            className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Open in full →
          </Link>
        </div>
        <AIPlayground />
      </div>
    </DashboardShell>
  );
}
