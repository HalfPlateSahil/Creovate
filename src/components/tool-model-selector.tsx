"use client";

import { useEffect, useState } from "react";
import { LoaderCircle, Zap } from "lucide-react";
import { PUTER_MODELS, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

type Provider = "puter" | "openai" | "anthropic" | "google";

interface ToolModelSelectorProps {
  provider: Provider;
  setProvider: (p: Provider) => void;
  model: string;
  setModel: (m: string) => void;
}

export function ToolModelSelector({
  provider,
  setProvider,
  model,
  setModel,
}: ToolModelSelectorProps) {
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [isFetchingModels, setIsFetchingModels] = useState(false);

  useEffect(() => {
    // Puter uses hardcoded free models — no API fetch needed
    if (provider === "puter") {
      setAvailableModels(PUTER_MODELS.map((m) => m.id));
      if (!PUTER_MODELS.find((m) => m.id === model)) {
        setModel(PUTER_DEFAULT_MODEL);
      }
      return;
    }

    async function fetchModels() {
      setIsFetchingModels(true);
      try {
        const res = await fetch(`/api/ai/models?provider=${provider}`);
        if (!res.ok) throw new Error("Fetch failed");
        const data = await res.json();
        
        if (data.models && data.models.length > 0) {
          setAvailableModels(data.models);
          if (!data.models.includes(model)) {
            setModel(data.models[0]);
          }
        } else {
          setAvailableModels([]);
        }
      } catch {
        setAvailableModels([]);
      } finally {
        setIsFetchingModels(false);
      }
    }
    
    fetchModels();
  }, [provider, model, setModel]);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-400">Provider</label>
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value as Provider)}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
        >
          <option value="puter">Puter (Free)</option>
          <option value="openai">OpenAI</option>
          <option value="anthropic">Anthropic</option>
          <option value="google">Google Gemini</option>
        </select>
        {provider === "puter" && (
          <div className="flex items-center gap-1.5 mt-1">
            <Zap className="size-3 text-emerald-400" />
            <span className="text-[10px] font-medium text-emerald-400">
              Free — no API key needed
            </span>
          </div>
        )}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400">Model</label>
          {isFetchingModels && (
            <LoaderCircle className="size-3 animate-spin text-cyan-400" />
          )}
        </div>
        {availableModels.length > 0 ? (
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          >
            {availableModels.map((m) => {
              const puterModel = provider === "puter" ? PUTER_MODELS.find((pm) => pm.id === m) : null;
              return (
                <option key={m} value={m}>
                  {puterModel ? puterModel.name : m}
                </option>
              );
            })}
          </select>
        ) : (
          <input
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="e.g. gpt-4o"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        )}
      </div>
    </div>
  );
}
