"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronDown, LoaderCircle, RefreshCw, TriangleAlert, Zap } from "lucide-react";
import { aiProviders, type ProviderId } from "@/lib/product";
import { PUTER_MODELS, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";
import { cn } from "@/lib/utils";

type ModelEntry = { id: string; name: string };

type Props = {
  provider: ProviderId;
  model: string;
  onProviderChange: (provider: ProviderId) => void;
  onModelChange: (model: string) => void;
  compact?: boolean;
};

const DEFAULT_MODELS: Record<ProviderId, string> = {
  puter: PUTER_DEFAULT_MODEL,
  openai: "gpt-4.1-mini",
  anthropic: "claude-3-5-sonnet-latest",
  google: "gemini-2.0-flash",
  groq: "llama-3.3-70b-versatile",
  mistral: "mistral-large-latest",
  freepik: "mystic",
  leonardo: "leonardo-kino-xl",
  github: "dall-e-3"
};

export function ModelSelector({ provider, model, onProviderChange, onModelChange, compact = false }: Props) {
  const [models, setModels] = useState<ModelEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasFetched, setHasFetched] = useState<Record<string, ModelEntry[]>>({});

  const fetchModels = useCallback(async (prov: ProviderId, force = false) => {
    // Puter uses hardcoded free models — no API fetch needed
    if (prov === "puter") {
      setModels(PUTER_MODELS);
      setError(null);
      setLoading(false);
      if (!PUTER_MODELS.find((m) => m.id === model)) {
        onModelChange(PUTER_DEFAULT_MODEL);
      }
      return;
    }

    const cached = hasFetched[prov];
    if (!force && cached) {
      setModels(cached);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    setModels([]);

    try {
      const res = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: prov }),
      });

      const data = await res.json() as { models?: ModelEntry[]; error?: string };

      if (!res.ok || data.error) {
        setError(data.error ?? "Failed to load models");
        setModels([]);
      } else {
        const list = data.models ?? [];
        setModels(list);
        setHasFetched((prev) => ({ ...prev, [prov]: list }));

        // Auto-select first model if current model not in list
        if (list.length > 0 && !list.find((m) => m.id === model)) {
          onModelChange(list[0].id);
        }
      }
    } catch {
      setError("Network error fetching models");
    } finally {
      setLoading(false);
    }
  }, [hasFetched, model, onModelChange]);

  // Fetch on mount
  useEffect(() => {
    void fetchModels(provider);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch on provider change
  useEffect(() => {
    void fetchModels(provider);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  function handleProviderChange(newProvider: ProviderId) {
    onModelChange(DEFAULT_MODELS[newProvider] ?? "");
    onProviderChange(newProvider);
  }

  const inputBase = cn(
    "w-full rounded-xl border bg-slate-950 text-sm text-white outline-none transition-colors",
    "border-slate-700 focus:border-cyan-400/50",
    compact ? "px-3 py-2" : "px-3.5 py-2.5"
  );

  return (
    <div className={cn("grid gap-3", compact ? "sm:grid-cols-2" : "sm:grid-cols-2")}>
      {/* Provider selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-400">Provider</label>
        <div className="relative">
          <select
            value={provider}
            onChange={(e) => handleProviderChange(e.target.value as ProviderId)}
            className={cn(inputBase, "appearance-none pr-8 cursor-pointer")}
          >
            {aiProviders.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" />
        </div>
        {/* Free badge for Puter */}
        {provider === "puter" && (
          <div className="flex items-center gap-1.5 mt-1">
            <Zap className="size-3 text-emerald-400" />
            <span className="text-[10px] font-medium text-emerald-400">
              Free — no API key needed
            </span>
          </div>
        )}
      </div>

      {/* Model selector */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400">Model</label>
          {!loading && provider !== "puter" && (
            <button
              type="button"
              onClick={() => void fetchModels(provider, true)}
              className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-cyan-400 transition-colors"
              title="Refresh model list"
            >
              <RefreshCw className="size-2.5" />
              Refresh
            </button>
          )}
        </div>

        {loading ? (
          <div className={cn(inputBase, "flex items-center gap-2 text-slate-500")}>
            <LoaderCircle className="size-3.5 animate-spin shrink-0" />
            <span className="text-xs">Fetching models…</span>
          </div>
        ) : error ? (
          <div className="space-y-1.5">
            <div className={cn(inputBase, "flex items-center gap-2 text-amber-400/80 border-amber-400/20")}>
              <TriangleAlert className="size-3.5 shrink-0" />
              <span className="text-xs truncate">{error}</span>
            </div>
            {/* Fallback manual input */}
            <input
              type="text"
              value={model}
              onChange={(e) => onModelChange(e.target.value)}
              placeholder="Enter model ID manually"
              className={inputBase}
            />
          </div>
        ) : models.length > 0 ? (
          <div className="relative">
            <select
              value={model}
              onChange={(e) => onModelChange(e.target.value)}
              className={cn(inputBase, "appearance-none pr-8 cursor-pointer")}
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name !== m.id ? `${m.name}` : m.id}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" />
          </div>
        ) : (
          <input
            type="text"
            value={model}
            onChange={(e) => onModelChange(e.target.value)}
            placeholder="Enter model ID"
            className={inputBase}
          />
        )}
      </div>
    </div>
  );
}
