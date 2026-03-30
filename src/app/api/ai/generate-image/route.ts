import { NextResponse } from "next/server";
import { decryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type GenerateImageRequest = {
  provider: string; // e.g. freepik, leonardo, github
  model: string;
  prompt: string;
  ratio?: string;
};

// Helper for image dimensions
function getDimensionsFromRatio(ratio: string | undefined, provider: string) {
  if (provider === "github") {
    if (ratio === "16:9") return "1792x1024";
    if (ratio === "9:16") return "1024x1792";
    return "1024x1024";
  }

  switch (ratio) {
    case "16:9":
      return { width: 1280, height: 720 };
    case "9:16":
      return { width: 720, height: 1280 };
    case "4:3":
      return { width: 1024, height: 768 };
    case "3:4":
      return { width: 768, height: 1024 };
    case "1:1":
    default:
      return { width: 1024, height: 1024 };
  }
}

async function resolveApiKey(provider: string) {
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

async function callFreepik(apiKey: string, prompt: string, model: string, ratio: string | undefined) {
  let sizeParam: any = { width: 1024, height: 1024 };

  if (model === "mystic" || model === "flux") {
    let aspect_ratio = "square_1_1";
    if (ratio === "16:9") aspect_ratio = "widescreen_16_9";
    if (ratio === "9:16") aspect_ratio = "social_story_9_16";
    if (ratio === "4:3") aspect_ratio = "classic_4_3";
    if (ratio === "3:4") aspect_ratio = "traditional_3_4";
    sizeParam = aspect_ratio;
  } else {
    // classic-fast uses explicit dimensions
    if (ratio === "16:9") sizeParam = { width: 1280, height: 720 };
    if (ratio === "9:16") sizeParam = { width: 720, height: 1280 };
    if (ratio === "4:3") sizeParam = { width: 1024, height: 768 };
    if (ratio === "3:4") sizeParam = { width: 768, height: 1024 };
  }

  const response = await fetch("https://api.freepik.com/v1/ai/text-to-image", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "x-freepik-api-key": apiKey
    },
    body: JSON.stringify({ 
      prompt, 
      styling: { model }, 
      image: { size: sizeParam } 
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`Freepik failed: ${data.message} | Details: ${JSON.stringify(data)}`);
  }
  
  if (data.data?.[0]?.base64) {
    return `data:image/png;base64,${data.data[0].base64}`;
  }
  if (data.data?.[0]?.url) {
    return data.data[0].url;
  }
  throw new Error("Invalid Freepik response format");
}

async function callLeonardo(apiKey: string, prompt: string, model: string, width: number, height: number) {
  const startResponse = await fetch("https://cloud.leonardo.ai/api/rest/v1/generations", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      prompt,
      modelId: model,
      width,
      height,
      num_images: 1,
    })
  });

  const startData = await startResponse.json();
  if (!startResponse.ok) throw new Error(startData.error || "Leonardo generation failed to start");

  const generationId = startData.sdGenerationJob?.generationId;
  if (!generationId) throw new Error("Could not retrieve Leonardo generation ID");

  // Poll for result up to 20 seconds
  for (let i = 0; i < 10; i++) {
    await new Promise(res => setTimeout(res, 2000));
    
    const checkResponse = await fetch(`https://cloud.leonardo.ai/api/rest/v1/generations/${generationId}`, {
      headers: { "Authorization": `Bearer ${apiKey}`, "Accept": "application/json" }
    });
    const checkData = await checkResponse.json();
    
    if (checkData.generations_by_pk?.status === "COMPLETE") {
      const url = checkData.generations_by_pk?.generated_images?.[0]?.url;
      if (url) return url;
      throw new Error("Leonardo completed but image URL missing");
    }
    if (checkData.generations_by_pk?.status === "FAILED") {
      throw new Error("Leonardo generation failed");
    }
  }

  throw new Error("Leonardo generation timed out");
}

async function callGitHubModels(apiKey: string, prompt: string, size: string) {
  // Using Azure compatible standard for github models image generation
  const response = await fetch("https://models.inference.ai.azure.com/models/chat/completions/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    // The endpoint acts like DALL-E wrapper
    body: JSON.stringify({
      prompt,
      n: 1,
      size,
      model: "dall-e-3"
    })
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || "GitHub Models generation failed");
  if (data.data?.[0]?.b64_json) {
    return `data:image/png;base64,${data.data[0].b64_json}`;
  }
  return data.data?.[0]?.url || "";
}

export async function POST(request: Request) {
  const { provider, model, prompt, ratio } = (await request.json()) as GenerateImageRequest;

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  try {
    const resolvedKey = await resolveApiKey(provider);

    if (!resolvedKey) {
      return NextResponse.json(
        { error: `No API key found for ${provider}. Save one in Settings → API Keys.` },
        { status: 400 }
      );
    }

    let imageUrl = "";
    
    // Resolve dimensions based on the provider and requested ratio
    const dims = getDimensionsFromRatio(ratio, provider);

    switch (provider) {
      case "freepik":
        imageUrl = await callFreepik(resolvedKey, prompt, model, ratio);
        break;
      case "leonardo":
        const leonardoDims = dims as { width: number; height: number };
        imageUrl = await callLeonardo(resolvedKey, prompt, model, leonardoDims.width, leonardoDims.height);
        break;
      case "github":
        const githubSize = dims as string;
        imageUrl = await callGitHubModels(resolvedKey, prompt, githubSize);
        break;
      default:
        throw new Error(`Provider ${provider} is not supported for image generation.`);
    }

    return NextResponse.json({ url: imageUrl });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Image generation failed." },
      { status: 500 }
    );
  }
}
