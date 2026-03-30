"use client";

import { useState, useTransition } from "react";
import { Heading, LoaderCircle, Sparkles } from "lucide-react";
import { ToolModelSelector } from "@/components/tool-model-selector";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { puterChat, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

export default function HeadlineGeneratorPage() {
  const [provider, setProvider] = useState<"puter" | "openai" | "anthropic" | "google">("puter");
  const [model, setModel] = useState<string>(PUTER_DEFAULT_MODEL);
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runGenerator(e: React.FormEvent) {
    e.preventDefault();
    if (!topic) return;

    startTransition(async () => {
      const prompt = `Act as an expert copywriter and YouTube strategist. Generate 10 high-converting, curiosity-driven headlines/hooks for the following topic: "${topic}".
      ${audience ? `Target audience: ${audience}.` : ""}
      Format the output as a numbered list. Make them punchy and irresistible to click.`;

      try {
        if (provider === "puter") {
          const output = await puterChat(prompt, { model });
          setResult(output);
        } else {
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
    <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
      {/* Left: Form */}
      <form onSubmit={runGenerator} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
            <Heading className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Generator Settings</p>
            <p className="text-xs text-slate-500">Configure your AI model and inputs</p>
          </div>
        </div>

        <ToolModelSelector
          provider={provider}
          setProvider={setProvider}
          model={model}
          setModel={setModel}
        />

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">What is your content about? *</label>
          <input
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. 5 habits of highly effective remote workers"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">Who is the target audience? (Optional)</label>
          <input
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. Freelancers, Tech founders"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || !topic}
          className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isPending ? "Generating..." : "Generate Headlines"}
        </button>
      </form>

      {/* Right: Output */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col">
        <p className="text-sm font-semibold text-white mb-4">Generated Hooks</p>
        <div className="flex-1 rounded-xl bg-slate-900 border border-slate-800 p-4 overflow-y-auto">
          {result ? (
            <MarkdownRenderer content={result} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-3 pb-8">
              <Heading className="size-8 opacity-20" />
              <p className="text-sm italic">
                Fill out the form and hit generate to see your headlines here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
