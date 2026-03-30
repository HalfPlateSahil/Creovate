/**
 * Client-side Puter.js AI helper.
 *
 * Puter.js loads via <script> in layout.tsx and exposes a global `puter` object.
 * This module wraps `puter.ai.chat()` and `puter.ai.txt2img()` for easy use
 * within React components. All calls are FREE — no API keys needed.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  interface Window {
    puter: {
      ai: {
        chat: (
          promptOrMessages: string | Array<{ role: string; content: string }>,
          optionsOrTestMode?: boolean | Record<string, unknown>,
          options?: Record<string, unknown>,
        ) => Promise<any>;
        txt2img: (
          prompt: string,
          optionsOrTestMode?: boolean | Record<string, unknown>,
        ) => Promise<HTMLImageElement>;
      };
      auth: {
        signIn: () => Promise<any>;
        isSignedIn: () => boolean;
      };
    };
  }
}

/** Popular free models available through Puter.js */
export const PUTER_MODELS = [
  { id: "gpt-4.1-nano", name: "GPT-4.1 Nano" },
  { id: "gpt-4.1-mini", name: "GPT-4.1 Mini" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini" },
  { id: "claude-sonnet-4-20250514", name: "Claude Sonnet 4" },
  { id: "claude-3-5-haiku-latest", name: "Claude 3.5 Haiku" },
  { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash" },
  { id: "gemini-2.5-flash-lite-preview-06-17", name: "Gemini 2.5 Flash Lite" },
  { id: "llama-4-scout-17b-16e-instruct", name: "Llama 4 Scout" },
  { id: "deepseek-chat", name: "DeepSeek Chat" },
  { id: "grok-3-mini-fast", name: "Grok 3 Mini Fast" },
  { id: "mistral-small-latest", name: "Mistral Small" },
];

/** Image generation models available through Puter.js */
export const PUTER_IMAGE_MODELS = [
  { id: "default", name: "Default (Nano Banana)", provider: "google-gemini" },
  { id: "nano-banana", name: "Nano Banana", provider: "google-gemini" },
  { id: "dall-e-3", name: "DALL-E 3", provider: "openai-image-generation" },
  { id: "gpt-image-1", name: "GPT Image 1", provider: "openai-image-generation" },
  { id: "flux-1.1-pro", name: "Flux 1.1 Pro", provider: "together" },
  { id: "flux-schnell", name: "Flux Schnell", provider: "together" },
];

export const PUTER_DEFAULT_MODEL = "gpt-4.1-nano";

/** Check if Puter.js SDK is loaded */
export function isPuterAvailable(): boolean {
  return typeof window !== "undefined" && !!window.puter?.ai;
}

/**
 * Generate text using Puter.js AI — completely free.
 * Supports system prompts via the messages array format.
 */
export async function puterChat(
  prompt: string,
  opts: { model?: string; systemPrompt?: string } = {},
): Promise<string> {
  if (!isPuterAvailable()) {
    throw new Error("Puter.js is not loaded yet. Please refresh the page.");
  }

  const model = opts.model || PUTER_DEFAULT_MODEL;

  // Build messages array to support system prompts
  const messages: Array<{ role: string; content: string }> = [];
  if (opts.systemPrompt) {
    messages.push({ role: "system", content: opts.systemPrompt });
  }
  messages.push({ role: "user", content: prompt });

  const response = await window.puter.ai.chat(messages, { model });

  // The response can be a string or an object with a message property
  if (typeof response === "string") return response;
  if (response?.message?.content) return response.message.content;
  if (response?.text) return response.text;
  // Fallback: try toString
  return String(response ?? "No response.");
}

/**
 * Generate an image using Puter.js AI — completely free.
 * Returns a data URL string of the generated image.
 */
export async function puterGenerateImage(
  prompt: string,
  opts: { model?: string; provider?: string; aspect_ratio?: string; width?: number; height?: number } = {},
): Promise<string> {
  if (!isPuterAvailable()) {
    throw new Error("Puter.js is not loaded yet. Please refresh the page.");
  }

  const options: Record<string, unknown> = {};
  if (opts.model && opts.model !== "default") {
    options.model = opts.model;
  }
  if (opts.provider) {
    options.provider = opts.provider;
  }
  if (opts.aspect_ratio) {
    options.aspect_ratio = opts.aspect_ratio;
  }
  if (opts.width) {
    options.width = opts.width;
  }
  if (opts.height) {
    options.height = opts.height;
  }

  const img = await window.puter.ai.txt2img(prompt, options);

  // puter.ai.txt2img returns an HTMLImageElement with src as data URL
  return img.src;
}

/**
 * Edit an image (inpainting) via Puter.js AI.
 */
export async function puterEditImage(
  prompt: string,
  baseImageBase64: string,
  maskImageBase64: string,
  opts: { model?: string; provider?: string } = {},
): Promise<string> {
  if (!isPuterAvailable()) {
    throw new Error("Puter.js is not loaded yet. Please refresh the page.");
  }

  const options: Record<string, unknown> = {
    image: baseImageBase64,
    mask: maskImageBase64,
  };
  if (opts.model && opts.model !== "default") {
    options.model = opts.model;
  }
  if (opts.provider) {
    options.provider = opts.provider;
  }

  const img = await window.puter.ai.txt2img(prompt, options);

  return img.src;
}
