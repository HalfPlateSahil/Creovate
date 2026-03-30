"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, KeyRound, LoaderCircle, XCircle } from "lucide-react";
import { aiProviders } from "@/lib/product";

type ProviderState = Record<string, string>;
type StatusMap = Record<string, { type: "success" | "error"; text: string }>;

export function ProviderKeyForm() {
  const [values, setValues] = useState<ProviderState>({});
  const [statuses, setStatuses] = useState<StatusMap>({});
  const [isPending, startTransition] = useTransition();
  const [savingProvider, setSavingProvider] = useState<string | null>(null);

  function updateValue(provider: string, value: string) {
    setValues((curr) => ({ ...curr, [provider]: value }));
    if (statuses[provider]) {
      setStatuses((curr) => {
        const next = { ...curr };
        delete next[provider];
        return next;
      });
    }
  }

  function saveProvider(provider: string) {
    setSavingProvider(provider);
    startTransition(async () => {
      try {
        const response = await fetch("/api/provider-keys", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ provider, apiKey: values[provider] }),
        });

        const data = (await response.json()) as { message?: string; error?: string };

        setStatuses((curr) => ({
          ...curr,
          [provider]: {
            type: response.ok ? "success" : "error",
            text: data.message ?? data.error ?? (response.ok ? "Saved." : "Failed to save."),
          },
        }));

        if (response.ok) {
          setValues((curr) => ({ ...curr, [provider]: "" }));
        }
      } catch {
        setStatuses((curr) => ({
          ...curr,
          [provider]: { type: "error", text: "Network error. Please try again." },
        }));
      } finally {
        setSavingProvider(null);
      }
    });
  }

  return (
    <div className="space-y-4">
      {aiProviders.map((provider) => {
        const isSaving = savingProvider === provider.id && isPending;
        const status = statuses[provider.id];

        return (
          <div
            key={provider.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <KeyRound className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{provider.name}</p>
                <p className="text-xs text-slate-500">{provider.hint}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="password"
                value={values[provider.id] ?? ""}
                onChange={(e) => updateValue(provider.id, e.target.value)}
                placeholder={`Paste your ${provider.name} API key`}
                className="flex-1 min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
              />
              <button
                type="button"
                onClick={() => saveProvider(provider.id)}
                disabled={isSaving || !values[provider.id]}
                className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50 shrink-0"
              >
                {isSaving ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  "Save"
                )}
              </button>
            </div>

            {status && (
              <div
                className={`mt-3 flex items-center gap-2 text-xs ${
                  status.type === "success" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="size-3.5 shrink-0" />
                ) : (
                  <XCircle className="size-3.5 shrink-0" />
                )}
                {status.text}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
