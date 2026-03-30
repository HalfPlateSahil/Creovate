"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Sparkles, Video } from "lucide-react";
import { ToolModelSelector } from "@/components/tool-model-selector";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { puterChat, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

export default function ScriptBuilderPage() {
  const [provider, setProvider] = useState<"puter" | "openai" | "anthropic" | "google">("puter");
  const [model, setModel] = useState<string>(PUTER_DEFAULT_MODEL);
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState("Long-form YouTube Video");
  const [keyPoints, setKeyPoints] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runGenerator(e: React.FormEvent) {
    e.preventDefault();
    if (!topic) return;

    startTransition(async () => {
      const prompt = `Act as an expert YouTube scriptwriter and retention specialist. Write a highly engaging script for a ${format} about: "${topic}".
      ${keyPoints ? `Make sure to cover these key points: ${keyPoints}` : ""}
      
      Structure the script clearly with the following sections:
      1. [HOOK] - First 5 seconds. Must be visually descriptive, pattern-interrupting, and create curiosity gap.
      2. [INTRO] - Establish authority and explain the value proposition.
      3. [BODY] - The core content. Break it down into clear beats or steps. Include visual cues in brackets [like this].
      4. [CTA] - A natural, non-salesy call to action.
      
      Keep the pacing fast and engaging.`;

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
    <div className="grid gap-6 lg:grid-cols-[1fr_500px]">
      {/* Left: Form */}
      <form onSubmit={runGenerator} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col h-fit">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-purple-400/10 text-purple-400">
            <Video className="size-4" />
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
          <label className="text-xs font-medium text-slate-400">Video format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          >
            <option value="Long-form YouTube Video (8-10 mins)">Long-form YouTube Video (8-10 mins)</option>
            <option value="YouTube Short (under 60s)">YouTube Short (under 60s)</option>
            <option value="Instagram Reel / TikTok">Instagram Reel / TikTok</option>
            <option value="Talking Head / VSL">Talking Head / VSL</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">Core Video Topic / Idea *</label>
          <input
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. How to use Notion to organize your entire life"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <div className="space-y-1.5 flex-1">
          <label className="text-xs font-medium text-slate-400">Key talking points (Optional)</label>
          <textarea
            rows={5}
            value={keyPoints}
            onChange={(e) => setKeyPoints(e.target.value)}
            placeholder="- Start with the 'second brain' concept&#10;- Show the main dashboard setup&#10;- Explain the daily review habit"
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || !topic}
          className="mt-auto w-full inline-flex justify-center items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isPending ? "Drafting Script..." : "Generate Script"}
        </button>
      </form>

      {/* Right: Output */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col lg:h-[800px]">
        <p className="text-sm font-semibold text-white mb-4">Generated Script</p>
        <div className="flex-1 rounded-xl bg-slate-900 border border-slate-800 p-5 overflow-y-auto">
          {result ? (
            <MarkdownRenderer content={result} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-3 pb-8">
              <Video className="size-8 opacity-20" />
              <p className="text-sm italic max-w-xs">
                Provide your topic and talking points to draft the full script structure here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
