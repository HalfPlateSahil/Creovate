import { NextResponse } from "next/server";
import { encryptSecret } from "@/lib/crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase environment variables are missing." },
      { status: 400 },
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Please log in first." }, { status: 401 });
  }

  const { provider, apiKey } = (await request.json()) as {
    provider?: string;
    apiKey?: string;
  };

  if (!provider || !apiKey) {
    return NextResponse.json(
      { error: "Provider and API key are required." },
      { status: 400 },
    );
  }

  const { error } = await supabase.from("creator_api_keys").upsert(
    {
      user_id: user.id,
      provider,
      encrypted_key: encryptSecret(apiKey),
      updated_at: new Date().toISOString(),
    },
    {
      onConflict: "user_id,provider",
    },
  );

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: `${provider} key saved securely.` });
}
