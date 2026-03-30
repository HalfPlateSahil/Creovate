"use client";

import { useState, useTransition } from "react";
import { Check, Copy, LoaderCircle, Sparkles, Terminal } from "lucide-react";
import { aiPlaygroundPresets, type ProviderId } from "@/lib/product";
import { ModelSelector } from "@/components/model-selector";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { puterChat, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

export function AIPlayground() {
  const [provider, setProvider] = useState<ProviderId>("puter");
  const [model, setModel] = useState<string>(PUTER_DEFAULT_MODEL);
  const [systemPrompt, setSystemPrompt] = useState<string>("");
  const [prompt, setPrompt] = useState<string>(aiPlaygroundPresets[0].prompt);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();

  function runPrompt() {
    setError(null);
    startTransition(async () => {
      try {
        if (provider === "puter") {
          // Client-side Puter.js call — free, no API key
          const output = await puterChat(prompt, {
            model,
            systemPrompt: systemPrompt || undefined,
          });
          setResult(output);
          setError(null);
        } else {
          // Server-side call for other providers
          const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ provider, model, prompt, systemPrompt: systemPrompt || undefined }),
          });

          const data = (await response.json()) as { output?: string; error?: string };
          if (data.error) {
            setError(data.error);
            setResult(null);
          } else {
            setResult(data.output ?? "No response.");
            setError(null);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "AI request failed.");
        setResult(null);
      }
    });
  }

  function loadPreset(index: number) {
    const preset = aiPlaygroundPresets[index];
    // Keep Puter as provider but use the preset's prompt
    setPrompt(preset.prompt);
    setResult(null);
    setError(null);
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* Left: input panel */}
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
            <Sparkles className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">AI Playground</p>
            <p className="text-xs text-slate-500">
              {provider === "puter"
                ? "Using Puter (Free) — no API key needed"
                : "Models auto-load from your connected provider key"}
            </p>
          </div>
        </div>

        {/* Provider + Model selector with auto-fetch */}
        <ModelSelector
          provider={provider}
          model={model}
          onProviderChange={setProvider}
          onModelChange={setModel}
        />

        {/* System Prompt */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">
            System prompt{" "}
            <span className="text-slate-600 font-normal">(optional)</span>
          </label>
          <textarea
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            rows={2}
            placeholder="e.g. You are an expert YouTube growth strategist…"
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
          />
        </div>

        {/* Prompt */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={7}
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <button
          type="button"
          onClick={runPrompt}
          disabled={isPending || !prompt.trim()}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isPending ? "Running…" : "Run prompt"}
        </button>
      </div>

      {/* Right: presets + output */}
      <div className="space-y-4">
        {/* Presets */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-semibold text-white mb-3">Quick presets</p>
          <div className="space-y-2">
            {aiPlaygroundPresets.map((preset, index) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => loadPreset(index)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-left transition hover:border-cyan-400/30 hover:bg-slate-800"
              >
                <p className="text-sm font-medium text-white">{preset.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {preset.title}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Output */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Terminal className="size-3.5 text-slate-500" />
              <p className="text-sm font-semibold text-white">Output</p>
            </div>
            {result && (
              <button
                type="button"
                onClick={copyResult}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
              >
                {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </div>

          {isPending && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <LoaderCircle className="size-3.5 animate-spin" />
              Generating response…
            </div>
          )}

          {error && !isPending && (
            <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          {result && !isPending && (
            <div className="max-h-80 overflow-y-auto">
              <MarkdownRenderer content={result} />
            </div>
          )}

          {!result && !error && !isPending && (
            <p className="text-xs text-slate-500 italic">
              Run a prompt to see the AI response here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
