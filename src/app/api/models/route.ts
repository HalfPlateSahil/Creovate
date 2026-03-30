import { NextRequest, NextResponse } from "next/server";
import { decryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Anthropic does not expose a public models list API — hardcode known models
const ANTHROPIC_MODELS = [
  { id: "claude-opus-4-5", name: "Claude Opus 4.5" },
  { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5" },
  { id: "claude-3-5-sonnet-latest", name: "Claude 3.5 Sonnet (Latest)" },
  { id: "claude-3-5-haiku-latest", name: "Claude 3.5 Haiku (Latest)" },
  { id: "claude-3-opus-20240229", name: "Claude 3 Opus" },
  { id: "claude-3-haiku-20240307", name: "Claude 3 Haiku" },
];

type ModelEntry = { id: string; name: string };

async function resolveApiKey(provider: string, explicitKey?: string): Promise<string | null> {
  if (explicitKey) return explicitKey;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
      .from("creator_api_keys")
      .select("encrypted_key")
      .eq("user_id", user.id)
      .eq("provider", provider)
      .maybeSingle();

    if (!data?.encrypted_key) return null;
    return decryptSecret(data.encrypted_key);
  } catch {
    return null;
  }
}

async function fetchOpenAIModels(apiKey: string): Promise<ModelEntry[]> {
  const res = await fetch("https://api.openai.com/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const data = await res.json() as { data?: { id: string; created: number }[]; error?: { message: string } };
  if (!res.ok) throw new Error(data.error?.message ?? "OpenAI models request failed");

  const preferred = [
    "gpt-4.1", "gpt-4.1-mini", "gpt-4.1-nano",
    "gpt-4o", "gpt-4o-mini",
    "o3", "o3-mini", "o1", "o1-mini",
    "gpt-4-turbo", "gpt-3.5-turbo",
  ];

  const all = (data.data ?? [])
    .filter((m) => /^(gpt-|o1|o3|o4|chatgpt-4)/.test(m.id) && !m.id.includes("instruct") && !m.id.includes("audio") && !m.id.includes("realtime"))
    .sort((a, b) => b.created - a.created);

  // Sort: preferred models first in order, then rest
  const prefixed = preferred
    .map((p) => all.find((m) => m.id === p))
    .filter(Boolean) as { id: string }[];
  const rest = all.filter((m) => !preferred.includes(m.id));

  return [...prefixed, ...rest].map((m) => ({ id: m.id, name: m.id }));
}

async function fetchGoogleModels(apiKey: string): Promise<ModelEntry[]> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}&pageSize=50`
  );
  const data = await res.json() as {
    models?: { name: string; displayName: string; supportedGenerationMethods?: string[] }[];
    error?: { message: string };
  };
  if (!res.ok) throw new Error(data.error?.message ?? "Google models request failed");

  return (data.models ?? [])
    .filter((m) =>
      m.name.includes("gemini") &&
      (m.supportedGenerationMethods ?? []).includes("generateContent")
    )
    .map((m) => ({
      id: m.name.replace("models/", ""),
      name: m.displayName,
    }));
}

async function fetchGroqModels(apiKey: string): Promise<ModelEntry[]> {
  const res = await fetch("https://api.groq.com/openai/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const data = await res.json() as { data?: { id: string; created: number }[]; error?: { message: string } };
  if (!res.ok) throw new Error(data.error?.message ?? "Groq models request failed");

  return (data.data ?? [])
    .sort((a, b) => b.created - a.created)
    .map((m) => ({ id: m.id, name: m.id }));
}

async function fetchMistralModels(apiKey: string): Promise<ModelEntry[]> {
  const res = await fetch("https://api.mistral.ai/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const data = await res.json() as { data?: { id: string; created: number }[]; error?: { message: string } };
  if (!res.ok) throw new Error(data.error?.message ?? "Mistral models request failed");

  return (data.data ?? [])
    .sort((a, b) => b.created - a.created)
    .map((m) => ({ id: m.id, name: m.id }));
}

export async function POST(req: NextRequest) {
  const body = await req.json() as { provider?: string; apiKey?: string };
  const { provider, apiKey: explicitKey } = body;

  if (!provider) {
    return NextResponse.json({ error: "Provider is required" }, { status: 400 });
  }

  // Anthropic is always available (hardcoded list, no key needed to list)
  if (provider === "anthropic") {
    return NextResponse.json({ models: ANTHROPIC_MODELS });
  }

  const apiKey = await resolveApiKey(provider, explicitKey);

  if (!apiKey) {
    return NextResponse.json(
      { error: `No API key available for ${provider}. Save one in Settings.` },
      { status: 401 }
    );
  }

  try {
    let models: ModelEntry[] = [];

    switch (provider) {
      case "openai":
        models = await fetchOpenAIModels(apiKey);
        break;
      case "google":
        models = await fetchGoogleModels(apiKey);
        break;
      case "groq":
        models = await fetchGroqModels(apiKey);
        break;
      case "mistral":
        models = await fetchMistralModels(apiKey);
        break;
      default:
        return NextResponse.json({ error: "Unknown provider" }, { status: 400 });
    }

    return NextResponse.json({ models });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch models" },
      { status: 500 }
    );
  }
}
