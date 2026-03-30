import { NextResponse } from "next/server";
import { decryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type GenerateRequest = {
  provider?: string;
  model?: string;
  prompt?: string;
  systemPrompt?: string;
  apiKey?: string;
};

async function resolveApiKey(provider: string, explicitKey?: string) {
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

async function callOpenAI(apiKey: string, model: string, prompt: string, systemPrompt?: string) {
  // Use Chat Completions for compatibility with all GPT models
  const messages: { role: string; content: string }[] = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, max_tokens: 4096 }),
  });

  const data = await response.json() as {
    choices?: { message?: { content?: string } }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(data.error?.message ?? "OpenAI request failed.");
  return data.choices?.[0]?.message?.content ?? JSON.stringify(data, null, 2);
}

async function callAnthropic(apiKey: string, model: string, prompt: string, systemPrompt?: string) {
  const body: Record<string, unknown> = {
    model,
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  };
  if (systemPrompt) body.system = systemPrompt;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  const data = await response.json() as {
    content?: { text?: string }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(data.error?.message ?? "Anthropic request failed.");
  return data.content?.map((item) => item.text).filter(Boolean).join("\n") ?? JSON.stringify(data, null, 2);
}

async function callGemini(apiKey: string, model: string, prompt: string, systemPrompt?: string) {
  const body: Record<string, unknown> = {
    contents: [{ parts: [{ text: prompt }] }],
  };
  if (systemPrompt) {
    body.systemInstruction = { parts: [{ text: systemPrompt }] };
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  const data = await response.json() as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(data.error?.message ?? "Gemini request failed.");
  return (
    data.candidates?.[0]?.content?.parts?.map((item) => item.text).filter(Boolean).join("\n") ??
    JSON.stringify(data, null, 2)
  );
}

// Groq uses OpenAI-compatible chat completions API
async function callGroq(apiKey: string, model: string, prompt: string, systemPrompt?: string) {
  const messages: { role: string; content: string }[] = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, max_tokens: 4096 }),
  });

  const data = await response.json() as {
    choices?: { message?: { content?: string } }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(data.error?.message ?? "Groq request failed.");
  return data.choices?.[0]?.message?.content ?? JSON.stringify(data, null, 2);
}

// Mistral uses OpenAI-compatible chat completions API
async function callMistral(apiKey: string, model: string, prompt: string, systemPrompt?: string) {
  const messages: { role: string; content: string }[] = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, max_tokens: 4096 }),
  });

  const data = await response.json() as {
    choices?: { message?: { content?: string } }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(data.error?.message ?? "Mistral request failed.");
  return data.choices?.[0]?.message?.content ?? JSON.stringify(data, null, 2);
}

export async function POST(request: Request) {
  const {
    provider = "openai",
    model = "gpt-4.1-mini",
    prompt,
    systemPrompt,
    apiKey,
  } = (await request.json()) as GenerateRequest;

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  try {
    const resolvedKey = await resolveApiKey(provider, apiKey);

    if (!resolvedKey) {
      return NextResponse.json(
        { error: `No API key found for ${provider}. Save one in Settings → API Keys.` },
        { status: 400 }
      );
    }

    let output = "";

    switch (provider) {
      case "anthropic":
        output = await callAnthropic(resolvedKey, model, prompt, systemPrompt);
        break;
      case "google":
        output = await callGemini(resolvedKey, model, prompt, systemPrompt);
        break;
      case "groq":
        output = await callGroq(resolvedKey, model, prompt, systemPrompt);
        break;
      case "mistral":
        output = await callMistral(resolvedKey, model, prompt, systemPrompt);
        break;
      case "openai":
      default:
        output = await callOpenAI(resolvedKey, model, prompt, systemPrompt);
        break;
    }

    return NextResponse.json({ output });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI request failed." },
      { status: 500 }
    );
  }
}
