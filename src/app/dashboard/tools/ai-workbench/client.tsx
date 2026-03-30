"use client";

import { useState, useTransition } from "react";
import { Cpu, LoaderCircle, Sparkles, Terminal } from "lucide-react";
import { ToolModelSelector } from "@/components/tool-model-selector";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { puterChat, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

export default function AIWorkbenchPage() {
  const [provider, setProvider] = useState<"puter" | "openai" | "anthropic" | "google">("puter");
  const [model, setModel] = useState<string>(PUTER_DEFAULT_MODEL);
  const [systemPrompt, setSystemPrompt] = useState(
    "You are an elite level prompt engineer and reasoning engine. Think step-by-step before answering. Provide detailed, expert analysis."
  );
  const [userPrompt, setUserPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runWorkbench(e: React.FormEvent) {
    e.preventDefault();
    if (!userPrompt) return;

    startTransition(async () => {
      try {
        if (provider === "puter") {
          // Client-side Puter.js call — free, no API key
          const output = await puterChat(userPrompt, {
            model,
            systemPrompt: systemPrompt || undefined,
          });
          setResult(output);
        } else {
          // For this simple mock workbench, we concatenate system and user prompt.
          // In a real pro app, we'd pass them as separate roles if supported.
          const prompt = `[SYSTEM]:\n${systemPrompt}\n\n[USER]:\n${userPrompt}`;

          const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ provider, model, prompt }),
          });

          const data = await response.json();
          setResult(data.output ?? data.error ?? "No response.");
        }
      } catch (err) {
        setResult(err instanceof Error ? err.message : "AI request failed.");
      }
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      {/* Left: Configuration Panel */}
      <form onSubmit={runWorkbench} className="space-y-6 rounded-2xl border border-cyan-500/20 bg-slate-900 p-6 flex flex-col h-fit relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
        
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-400">
            <Cpu className="size-4" />
          </div>
          <div>
            <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Pro Configuration</p>
            <p className="text-xs text-slate-500">Route across providers securely</p>
          </div>
        </div>

        <ToolModelSelector
          provider={provider}
          setProvider={setProvider}
          model={model}
          setModel={setModel}
        />

        <div className="space-y-1.5 flex-1">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">System Instructions</label>
          <textarea
            rows={4}
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-xs leading-5 text-emerald-400 font-mono outline-none focus:border-cyan-400/50 transition-colors placeholder:text-slate-600"
          />
        </div>

        <div className="space-y-1.5 flex-1">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">User Input / Data *</label>
          <textarea
            required
            rows={8}
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Paste your raw text, data, or request here..."
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || !userPrompt}
          className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin text-white" />
          ) : (
            <Sparkles className="size-4 text-white" />
          )}
          {isPending ? "Computing..." : "Execute Request"}
        </button>
      </form>

      {/* Right: Console Output */}
      <div className="rounded-2xl border border-slate-800 bg-black p-0 flex flex-col lg:h-[850px] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-950/80">
          <Terminal className="size-3.5 text-slate-500" />
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">Workbench Console</p>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-slate-800" />
            <div className="size-2.5 rounded-full bg-slate-800" />
            <div className="size-2.5 rounded-full bg-slate-800" />
          </div>
        </div>
        <div className="flex-1 p-5 overflow-y-auto w-full max-w-full">
          {result ? (
            <MarkdownRenderer content={result} className="prose-invert" />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 space-y-3 pb-8 font-mono">
              <Cpu className="size-8 opacity-20" />
              <p className="text-xs max-w-sm">
                Waiting for input... System ready.
                <br />
                <span className="text-cyan-500/50 mt-2 block">» connection established</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
