"use client";

import { useState, useTransition } from "react";
import { Check, Copy, LoaderCircle, RotateCcw, Sparkles, Terminal } from "lucide-react";
import { getToolById, type ProviderId } from "@/lib/product";
import { ModelSelector } from "@/components/model-selector";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { puterChat, PUTER_DEFAULT_MODEL } from "@/lib/puter-ai";

type Props = {
  toolId: string;
};

/** Replace {fieldId} placeholders in the prompt template with user-provided values. */
function buildPrompt(template: string, values: Record<string, string>): string {
  return template.replace(
    /\{(\w+)(?:\|([^}]+))?\}/g,
    (match, key: string, conditional?: string) => {
      const val = values[key] ?? "";
      if (!val) return "";
      // Conditional blocks: {key|prefix: {key}} — renders prefix + value if value present
      if (conditional) {
        return conditional.replace(`{${key}}`, val);
      }
      return val;
    }
  );
}

const DEFAULT_PROVIDER: ProviderId = "puter";
const DEFAULT_MODEL = PUTER_DEFAULT_MODEL;

export function ToolRunner({ toolId }: Props) {
  const tool = getToolById(toolId);

  // Initialize values state based on the tool's fields or empty object if tool is not found
  const [values, setValues] = useState<Record<string, string>>(() => {
    if (!tool) return {};
    return Object.fromEntries(
      tool.fields
        .filter((f) => f.type === "select" && f.options?.length)
        .map((f) => [f.id, f.options![0]])
    );
  });

  const [provider, setProvider] = useState<ProviderId>(DEFAULT_PROVIDER);
  const [model, setModel] = useState<string>(DEFAULT_MODEL);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();

  function updateValue(fieldId: string, value: string) {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
  }

  function runTool() {
    if (!tool) return;
    const missingRequired = tool.fields.filter(
      (f) => f.required && !values[f.id]?.trim()
    );
    if (missingRequired.length > 0) {
      setError(`Please fill in: ${missingRequired.map((f) => f.label).join(", ")}`);
      return;
    }

    setError(null);
    setResult(null);

    startTransition(async () => {
      if (!tool) return;
      const prompt = buildPrompt(tool.promptTemplate, values);
      const systemPrompt = tool.systemPrompt || undefined;

      try {
        if (provider === "puter") {
          // Client-side Puter.js call — free, no API key
          const output = await puterChat(prompt, { model, systemPrompt });
          setResult(output);
        } else {
          // Server-side call for other providers
          const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ provider, model, prompt, systemPrompt }),
          });

          const data = (await response.json()) as { output?: string; error?: string };
          if (data.error) {
            setError(data.error);
          } else {
            setResult(data.output ?? "No output.");
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "AI request failed.");
      }
    });
  }

  function reset() {
    if (!tool) return;
    setValues(
      Object.fromEntries(
        tool.fields
          .filter((f) => f.type === "select" && f.options?.length)
          .map((f) => [f.id, f.options![0]])
      )
    );
    setResult(null);
    setError(null);
  }

  if (!tool) {
    return <div className="p-6 text-sm text-slate-500">Tool not found.</div>;
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const providerLabel = provider === "puter" ? "Puter (Free)" : provider;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_480px]">
      {/* Left: inputs */}
      <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Configure inputs</p>
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        </div>

        {/* Dynamic fields */}
        <div className="space-y-4">
          {tool.fields.map((field) => (
            <div key={field.id} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-slate-300">
                  {field.label}
                  {!field.required && (
                    <span className="ml-1.5 text-slate-600 font-normal">(optional)</span>
                  )}
                </label>
              </div>

              {field.hint && (
                <p className="text-[11px] text-slate-600">{field.hint}</p>
              )}

              {field.type === "textarea" ? (
                <textarea
                  value={values[field.id] ?? ""}
                  onChange={(e) => updateValue(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  rows={field.rows ?? 3}
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
                />
              ) : field.type === "select" ? (
                <div className="relative">
                  <select
                    value={values[field.id] ?? ""}
                    onChange={(e) => updateValue(field.id, e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors cursor-pointer"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              ) : (
                <input
                  type="text"
                  value={values[field.id] ?? ""}
                  onChange={(e) => updateValue(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50 transition-colors"
                />
              )}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800" />

        {/* AI config */}
        {tool.tier === "ai" && (
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              AI Configuration
            </p>
            <ModelSelector
              provider={provider}
              model={model}
              onProviderChange={setProvider}
              onModelChange={setModel}
              compact
            />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3">
            <p className="text-xs text-red-400">{error}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="button"
          onClick={runTool}
          disabled={isPending}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isPending ? "Generating…" : `Generate with ${providerLabel}`}
        </button>
      </div>

      {/* Right: output */}
      <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950">
        {/* Output header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-slate-500" />
            <p className="text-sm font-semibold text-white">Output</p>
          </div>
          {result && (
            <button
              type="button"
              onClick={copyResult}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
            >
              {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
              {copied ? "Copied!" : "Copy output"}
            </button>
          )}
        </div>

        {/* Output body */}
        <div className="flex-1 p-6 min-h-[400px]">
          {isPending && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
              <LoaderCircle className="size-8 animate-spin text-cyan-400/50" />
              <p className="text-sm">Generating your content…</p>
              <p className="text-xs text-slate-600">Using {providerLabel} · {model}</p>
            </div>
          )}

          {!isPending && !result && !error && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
                <Sparkles className="size-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Ready to generate</p>
                <p className="text-xs text-slate-600 mt-1">
                  Fill in the inputs and click Generate
                </p>
              </div>
            </div>
          )}

          {!isPending && result && (
            <div className="overflow-auto">
              <MarkdownRenderer content={result} />
            </div>
          )}
        </div>

        {/* Word count / char count when has result */}
        {result && (
          <div className="flex items-center gap-4 px-6 py-3 border-t border-slate-800">
            <p className="text-[11px] text-slate-600">
              {result.split(/\s+/).filter(Boolean).length} words
            </p>
            <p className="text-[11px] text-slate-600">{result.length} chars</p>
          </div>
        )}
      </div>
    </div>
  );
}
