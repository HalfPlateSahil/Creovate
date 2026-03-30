"use client";

import { useState, useTransition } from "react";
import { Download, ImageIcon, LoaderCircle, Sparkles, WandSparkles, Zap, KeyRound, ExternalLink } from "lucide-react";
import { puterGenerateImage, PUTER_IMAGE_MODELS } from "@/lib/puter-ai";

const IMAGE_PROVIDERS = [
  { id: "puter", name: "Puter (Free)", isFree: true, hint: "Free high-quality models via Puter.js" },
  { id: "freepik", name: "Freepik API", isFree: false, hint: "Ultra-realistic visuals using Freepik" },
  { id: "leonardo", name: "Leonardo.Ai", isFree: false, hint: "Creative stylistic image generation" },
  { id: "github", name: "GitHub Models", isFree: false, hint: "Access image generation via GitHub" }
];

const MODELS_BY_PROVIDER: Record<string, {id: string, name: string, provider?: string}[]> = {
  puter: PUTER_IMAGE_MODELS,
  freepik: [
    { id: "classic-fast", name: "Classic Fast" },
    { id: "flux", name: "Flux" },
    { id: "mystic", name: "Mystic" }
  ],
  leonardo: [
    { id: "b7aa9939-abed-4d4e-96c4-140b8c65dd92", name: "Leonardo Kino XL" },
    { id: "6b645e3a-d64f-4341-a6d8-7bea56ebfc23", name: "AlbedoBase XL" }
  ],
  github: [
    { id: "dall-e-3", name: "DALL-E 3" }
  ]
};

const ASPECT_RATIOS = [
  { id: "1:1", name: "Square (1:1)" },
  { id: "16:9", name: "Widescreen (16:9)" },
  { id: "9:16", name: "Vertical (9:16)" },
  { id: "4:3", name: "Standard (4:3)" },
  { id: "3:4", name: "Portrait (3:4)" },
];

export default function AIImageGeneratorClient() {
  const [providerId, setProviderId] = useState("puter");
  const [modelObj, setModelObj] = useState(MODELS_BY_PROVIDER["puter"][0]);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const [isEditing, setIsEditing] = useState(false);
  const [editAction, setEditAction] = useState<string | null>(null);

  async function runFreepikEdit(action: string) {
    if (!imageUrl) {
      setError("You must generate an image first before you can edit it.");
      return;
    }
    
    setIsEditing(true);
    setEditAction(action);
    setError(null);
    try {
      const response = await fetch("/api/ai/freepik-edit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "freepik", action, imageUrl, prompt })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to edit image");
      if (data.url) setImageUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Editing failed.");
    } finally {
      setIsEditing(false);
      setEditAction(null);
    }
  }

  function handleProviderChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newProv = e.target.value;
    setProviderId(newProv);
    setModelObj(MODELS_BY_PROVIDER[newProv][0]);
  }

  function runGenerator(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt) return;

    setError(null);
    startTransition(async () => {
      try {
        if (providerId === "puter") {
          const url = await puterGenerateImage(prompt, {
            model: modelObj.id,
            provider: modelObj.provider,
            aspect_ratio: aspectRatio,
          });
          setImageUrl(url);
        } else {
          const response = await fetch("/api/ai/generate-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              provider: providerId,
              model: modelObj.id,
              prompt,
              ratio: aspectRatio
            })
          });

          const data = (await response.json()) as { url?: string; error?: string };
          
          if (!response.ok) {
            throw new Error(data.error || "Failed to generate image from API");
          }
          if (!data.url) {
            throw new Error("No image was returned from the API.");
          }

          setImageUrl(data.url);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Image generation failed.");
        setImageUrl(null);
      }
    });
  }

  function downloadImage() {
    if (!imageUrl) return;
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `creovate-ai-image-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const selectedProvider = IMAGE_PROVIDERS.find(p => p.id === providerId);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_500px]">
      {/* Left: Form */}
      <form onSubmit={runGenerator} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col h-fit">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-orange-400/10 text-orange-400">
            <WandSparkles className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Image Generation</p>
            <p className="text-xs text-slate-500">{selectedProvider?.hint}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Provider</label>
              <div className="relative">
                <select
                  value={providerId}
                  onChange={handleProviderChange}
                  className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors cursor-pointer"
                >
                  {IMAGE_PROVIDERS.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Model</label>
              <div className="relative">
                <select
                  value={modelObj.id}
                  onChange={(e) => {
                    const selected = MODELS_BY_PROVIDER[providerId].find(m => m.id === e.target.value);
                    if (selected) setModelObj(selected);
                  }}
                  className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors cursor-pointer"
                >
                  {MODELS_BY_PROVIDER[providerId].map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                  </select>
                <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">Aspect Ratio</label>
            <div className="relative">
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-cyan-400/50 transition-colors cursor-pointer"
              >
                {ASPECT_RATIOS.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-1.5 mt-2">
            {selectedProvider?.isFree ? (
              <>
                <Zap className="size-3 text-emerald-400" />
                <span className="text-[10px] font-medium text-emerald-400">
                  Free — no API key needed
                </span>
              </>
            ) : (
              <>
                <KeyRound className="size-3 text-amber-400" />
                <span className="text-[10px] font-medium text-amber-400">
                  Requires personal API key
                </span>
              </>
            )}
          </div>
        </div>

        {providerId === "freepik" && (
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-400">Freepik Advanced AI Editor</p>
              {isEditing && <LoaderCircle className="size-3.5 animate-spin text-cyan-400" />}
            </div>
            {(!imageUrl && providerId === "freepik") && (
               <p className="text-[10px] text-amber-500/80 mb-2">Generate an image first to use these edit features.</p>
            )}
            <div className="flex flex-wrap gap-2">
              <button 
                type="button"
                onClick={() => runFreepikEdit("expand")}
                disabled={!imageUrl || isEditing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editAction === "expand" ? <LoaderCircle className="size-3 animate-spin"/> : <Sparkles className="size-3" />}
                AI Expand
              </button>
              <button 
                type="button"
                onClick={() => runFreepikEdit("relight")}
                disabled={!imageUrl || isEditing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editAction === "relight" ? <LoaderCircle className="size-3 animate-spin"/> : <Sparkles className="size-3" />}
                AI Relight
              </button>
              <button 
                type="button"
                onClick={() => runFreepikEdit("upscale")}
                disabled={!imageUrl || isEditing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editAction === "upscale" ? <LoaderCircle className="size-3 animate-spin"/> : <Sparkles className="size-3" />}
                AI Upscaler
              </button>
              <button 
                type="button"
                onClick={() => runFreepikEdit("upscale_precision")}
                disabled={!imageUrl || isEditing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editAction === "upscale_precision" ? <LoaderCircle className="size-3 animate-spin"/> : <Sparkles className="size-3" />}
                Precision Upscale
              </button>
              <button 
                type="button"
                onClick={() => runFreepikEdit("camera")}
                disabled={!imageUrl || isEditing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editAction === "camera" ? <LoaderCircle className="size-3 animate-spin"/> : <Sparkles className="size-3" />}
                Change Camera
              </button>
            </div>
          </div>
        )}

        <div className="space-y-1.5 pt-2">
          <label className="text-xs font-medium text-slate-400">Prompt / Image Description *</label>
          <textarea
            required
            rows={5}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A highly detailed cinematic shot of a futuristic cyberpunk city with neon lights..."
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none focus:border-cyan-400/50 transition-colors"
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3">
            <p className="text-[11px] leading-relaxed text-red-400 break-words">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending || isEditing || !prompt}
          className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isPending ? "Generating Image..." : "Generate Image"}
        </button>
      </form>

      {/* Right: Output */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col h-full items-center justify-center relative min-h-[400px]">
        {isPending || isEditing ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <LoaderCircle className="size-8 animate-spin text-cyan-400/50" />
            <p className="text-sm">{isEditing ? `Applying ${editAction}...` : "Creating your image…"}</p>
            {!isEditing && <p className="text-[10px] text-slate-600">Model: {modelObj.name}</p>}
          </div>
        ) : imageUrl ? (
          <div className="w-full h-full flex flex-col justify-center items-center">
            {/* The returned image is a base64 encoded URL or deep URL */}
            <img 
              src={imageUrl} 
              alt="Generated AI" 
              className="w-full h-auto rounded-xl object-contain shadow-2xl shadow-cyan-500/10 border border-slate-800/50 max-h-[700px]" 
            />
            <button
              onClick={downloadImage}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700"
            >
              <Download className="size-4 text-cyan-400" />
              Download Image
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-slate-500 space-y-3">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
              <ImageIcon className="size-6 text-slate-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Ready to visualize</p>
              <p className="text-xs text-slate-600 mt-1 max-w-xs">
                Select your provider and describe the image you want.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
