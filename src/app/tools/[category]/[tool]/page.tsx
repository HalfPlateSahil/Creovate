import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getToolById, getCategoryById } from "@/lib/product";
import { DashboardShell } from "@/components/dashboard-shell";
import { ToolRunner } from "@/components/tool-runner";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ category: string; tool: string }>;
};

export default async function ToolPage({ params }: Props) {
  const { category, tool: toolId } = await params;

  const tool = getToolById(toolId);
  const cat = getCategoryById(category);

  if (!tool || tool.category !== category) {
    notFound();
  }

  const Icon = tool.icon;

  return (
    <DashboardShell
      heading={tool.name}
      description={tool.description}
    >
      {/* Back + breadcrumb */}
      <div className="flex items-center gap-2 -mt-4">
        <Link
          href="/tools"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <ArrowLeft className="size-3" />
          Tool library
        </Link>
        <span className="text-slate-700">/</span>
        {cat && (
          <>
            <span className={cn("text-xs font-medium", cat.accentColor)}>
              {cat.name}
            </span>
            <span className="text-slate-700">/</span>
          </>
        )}
        <span className="text-xs text-slate-500 truncate">{tool.name}</span>
      </div>

      {/* Tool hero card */}
      <div className={cn(
        "flex items-center gap-4 rounded-2xl border p-5",
        cat?.borderColor ?? "border-slate-800",
        cat?.bgColor ? `${cat.bgColor}/30` : "bg-slate-900/50"
      )}>
        <div className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-xl",
          cat?.bgColor ?? "bg-cyan-400/10"
        )}>
          <Icon className={cn("size-6", cat?.accentColor ?? "text-cyan-400")} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <h2 className="text-sm font-bold text-white">{tool.name}</h2>
            <span className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              tool.tier === "ai"
                ? "bg-cyan-400/10 text-cyan-400"
                : "bg-emerald-400/10 text-emerald-400"
            )}>
              {tool.tier === "ai" ? "AI powered" : "Free"}
            </span>
          </div>
          <p className="text-xs text-slate-400">{tool.tagline}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tool runner */}
      <ToolRunner toolId={tool.id} />
    </DashboardShell>
  );
}

export async function generateMetadata({ params }: Props) {
  const { tool: toolId } = await params;
  const tool = getToolById(toolId);
  if (!tool) return {};
  return {
    title: `${tool.name} — Creovate`,
    description: tool.description,
  };
}
