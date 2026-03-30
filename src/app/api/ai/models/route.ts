import { NextResponse } from "next/server";
import { decryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function resolveApiKey(provider: string) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("creator_api_keys")
    .select("encrypted_key")
    .eq("user_id", user.id)
    .eq("provider", provider)
    .maybeSingle();

  if (!data?.encrypted_key) return null;

  return decryptSecret(data.encrypted_key);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get("provider");

  if (!provider) {
    return NextResponse.json({ error: "Provider is required." }, { status: 400 });
  }

  try {
    const apiKey = await resolveApiKey(provider);

    if (!apiKey) {
      // If no API key is found, return empty or fallback so the UI knows
      return NextResponse.json({ models: [] });
    }

    if (provider === "openai") {
      const res = await fetch("https://api.openai.com/v1/models", {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (!res.ok) throw new Error("OpenAI fetch failed");
      const data = await res.json() as { data: { id: string }[] };
      const models = data.data
        .map((m) => m.id)
        .filter((id) => id.includes("gpt") || id.includes("o1"))
        .sort();
      return NextResponse.json({ models });
    }

    if (provider === "google") {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
      if (!res.ok) throw new Error("Google fetch failed");
      const data = await res.json() as { models: { name: string; supportedGenerationMethods: string[] }[] };
      const models = data.models
        .filter((m) => m.name.includes("gemini") && m.supportedGenerationMethods.includes("generateContent"))
        .map((m) => m.name.replace("models/", ""))
        .sort();
      return NextResponse.json({ models });
    }

    if (provider === "anthropic") {
      // Anthropic does have a /v1/models endpoint now, so we can try it.
      try {
        const res = await fetch("https://api.anthropic.com/v1/models", {
          headers: {
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
          },
        });
        if (res.ok) {
          const data = await res.json() as { data: { id: string; type: string }[] };
          const models = data.data
            .filter((m) => m.type === "model")
            .map((m) => m.id)
            .sort();
          return NextResponse.json({ models });
        }
      } catch {
        // Fallback to hardcoded list if endpoint fails or key acts up for model listing
      }
      return NextResponse.json({
        models: [
          "claude-3-7-sonnet-latest",
          "claude-3-5-sonnet-latest",
          "claude-3-5-haiku-latest",
          "claude-3-opus-20240229",
        ],
      });
    }

    return NextResponse.json({ models: [] });
  } catch (error) {
    console.error("Model fetch error:", error);
    return NextResponse.json({ models: [] });
  }
}
