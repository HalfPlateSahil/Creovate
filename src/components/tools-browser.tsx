"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { toolCategories, creatorTools, searchTools, type ToolCategory } from "@/lib/product";
import { cn } from "@/lib/utils";

const CUSTOM_DASHBOARD_TOOLS = new Set([
  "ai-workbench",
  "caption-studio",
  "headline-generator",
  "image-converter",
  "pdf-editor",
  "script-builder",
  "video-editor"
]);

export function ToolsBrowser() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const toolList = useMemo(() => {
    let tools = query.trim() ? searchTools(query) : creatorTools;
    if (activeCategory !== "all") {
      tools = tools.filter((t) => t.category === activeCategory);
    }
    return tools;
  }, [query, activeCategory]);

  const categoryMap = Object.fromEntries(toolCategories.map((c) => [c.id, c])) as Record<string, ToolCategory>;

  return (
    <div className="space-y-6">
      {/* Search + stats */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) setActiveCategory("all");
            }}
            placeholder="Search tools… (e.g. YouTube, SEO, email)"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
          />
        </div>
        <p className="text-xs text-slate-500 shrink-0">
          {toolList.length} tool{toolList.length !== 1 ? "s" : ""}
          {activeCategory !== "all"
            ? ` in ${categoryMap[activeCategory]?.name ?? activeCategory}`
            : " available"}
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none -mx-1 px-1">
        <button
          onClick={() => { setActiveCategory("all"); setQuery(""); }}
          className={cn(
            "shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
            activeCategory === "all"
              ? "bg-cyan-400 text-slate-950"
              : "border border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-slate-200"
          )}
        >
          All tools
          <span className={cn(
            "ml-1.5 text-xs",
            activeCategory === "all" ? "text-slate-950/60" : "text-slate-600"
          )}>
            {creatorTools.length}
          </span>
        </button>

        {toolCategories.map((cat) => {
          const count = creatorTools.filter((t) => t.category === cat.id).length;
          const isActive = activeCategory === cat.id;
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setQuery(""); }}
              className={cn(
                "shrink-0 flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                isActive
                  ? "bg-slate-800 text-white border border-slate-700"
                  : "border border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-slate-200"
              )}
            >
              <Icon className={cn("size-3.5 shrink-0", isActive ? cat.accentColor : "text-slate-600")} />
              {cat.name}
              <span className={cn(
                "text-xs",
                isActive ? "text-slate-400" : "text-slate-600"
              )}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results */}
      {query && (
        <p className="text-xs text-slate-500">
          {toolList.length} result{toolList.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
        </p>
      )}

      {/* Tools grid */}
      {toolList.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {toolList.map((tool) => {
            const cat = categoryMap[tool.category];
            const Icon = tool.icon;
            return (
              <Link
                key={tool.id}
                href={CUSTOM_DASHBOARD_TOOLS.has(tool.id) ? `/dashboard/tools/${tool.id}` : `/tools/${tool.category}/${tool.id}`}
                className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700 hover:bg-slate-800/70"
              >
                {/* Icon + tier badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "flex size-10 items-center justify-center rounded-xl",
                    cat?.bgColor ?? "bg-cyan-400/10"
                  )}>
                    <Icon className={cn("size-5", cat?.accentColor ?? "text-cyan-400")} />
                  </div>
                  <span className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                    tool.tier === "ai"
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "bg-emerald-400/10 text-emerald-400"
                  )}>
                    {tool.tier === "ai" ? "AI" : "Free"}
                  </span>
                </div>

                {/* Name + tagline */}
                <h3 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors mb-1">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-500 leading-5 flex-1">{tool.tagline}</p>

                {/* Category + arrow */}
                <div className="flex items-center justify-between mt-4">
                  <span className={cn(
                    "text-[10px] font-medium uppercase tracking-wider",
                    cat?.accentColor ?? "text-cyan-400"
                  )}>
                    {cat?.name ?? tool.category}
                  </span>
                  <ArrowRight className="size-3.5 text-slate-600 transition group-hover:text-cyan-400 group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 mb-4">
            <Search className="size-7 text-slate-600" />
          </div>
          <h3 className="text-sm font-semibold text-white mb-1">No tools found</h3>
          <p className="text-xs text-slate-500 max-w-xs">
            Try a different search term or browse by category.
          </p>
          <button
            onClick={() => { setQuery(""); setActiveCategory("all"); }}
            className="mt-4 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-400 hover:text-white transition"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
