import { NextResponse } from "next/server";
import { decryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { provider, action, imageUrl, prompt } = await request.json();

  if (provider !== "freepik") {
    return NextResponse.json({ error: "Editing is currently only supported for Freepik images." }, { status: 400 });
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) throw new Error("Database connection failed");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const { data: keyData } = await supabase
      .from("creator_api_keys")
      .select("encrypted_key")
      .eq("user_id", user.id)
      .eq("provider", "freepik")
      .maybeSingle();

    if (!keyData?.encrypted_key) {
      return NextResponse.json({ error: "No Freepik API key found." }, { status: 400 });
    }

    const resolvedKey = decryptSecret(keyData.encrypted_key);
    
    // Download the image and convert it to base64 if it's a regular URL,
    // or parse base64 directly from data URI.
    let base64Image = "";
    if (imageUrl.startsWith("data:image")) {
       base64Image = imageUrl.split(",")[1];
    } else {
       const imgRes = await fetch(imageUrl);
       const buffer = await imgRes.arrayBuffer();
       base64Image = Buffer.from(buffer).toString("base64");
    }

    let endpoint = "";
    let bodyPayload: any = { image: { base64: base64Image } };

    switch (action) {
      case "expand":
        endpoint = "image-expand";
        bodyPayload.prompt = prompt || "expand naturally";
        break;
      case "relight":
        endpoint = "image-relight";
        bodyPayload.prompt = prompt || "cinematic lighting";
        break;
      case "upscale":
        endpoint = "image-upscaler";
        bodyPayload.scale_factor = "2x"; // Default hardcoded or we can pass it
        bodyPayload.optimized_for = "standard";
        break;
      case "upscale_precision":
        endpoint = "image-upscaler";
        bodyPayload.scale_factor = "2x";
        bodyPayload.optimized_for = "photo"; // Use a higher precision preset if possible
        break;
      case "camera":
        endpoint = "image-change-camera";
        // prompt is invalid for this endpoint. We use rotate, vertical, zoom instead.
        bodyPayload.rotate = 30; // degrees
        bodyPayload.vertical = 0;
        bodyPayload.zoom = 1;
        // image-change-camera expects the image to be a string (data URI or HTTPS URL)
        bodyPayload.image = imageUrl.startsWith("data:image") 
          ? imageUrl 
          : `data:image/png;base64,${base64Image}`;
        break;
      default:
        throw new Error("Invalid editing action.");
    }

    const response = await fetch(`https://api.freepik.com/v1/ai/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "x-freepik-api-key": resolvedKey
      },
      body: JSON.stringify(bodyPayload)
    });

    const data = await response.json();

    if (!response.ok) {
      // Trying plain base64 without object wrap just in case
      const retryResponse = await fetch(`https://api.freepik.com/v1/ai/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "x-freepik-api-key": resolvedKey
        },
        body: JSON.stringify({ ...bodyPayload, image: base64Image })
      });
      const retryData = await retryResponse.json();
      if (!retryResponse.ok) {
         throw new Error(`Freepik Edit Error (${endpoint}): Original rejection: ${JSON.stringify(data)} | Retry rejection: ${JSON.stringify(retryData)}`);
      }
      if (retryData.data?.[0]?.base64) {
        return NextResponse.json({ url: `data:image/png;base64,${retryData.data[0].base64}` });
      }
      return NextResponse.json({ url: retryData.data?.[0]?.url || "" });
    }

    if (data.data?.[0]?.base64) {
      return NextResponse.json({ url: `data:image/png;base64,${data.data[0].base64}` });
    }
    
    if (data.data?.[0]?.url) {
      return NextResponse.json({ url: data.data[0].url });
    }

    throw new Error("No valid image data returned from Freepik editing API");
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Image editing failed." },
      { status: 500 }
    );
  }
}
