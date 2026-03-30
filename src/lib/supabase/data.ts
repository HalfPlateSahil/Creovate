import { decryptSecret } from "@/lib/crypto";
import { isSupabaseConfigured } from "@/lib/env";
import { aiProviders, exampleProjects } from "@/lib/product";
import { maskSecret } from "@/lib/utils";
import { createSupabaseServerClient, getOptionalUser } from "@/lib/supabase/server";

export type StoredProviderKey = {
  provider: string;
  maskedKey: string;
  updatedAt: string;
};

export async function getWorkspaceSnapshot() {
  const user = await getOptionalUser();

  return {
    user,
    projects: exampleProjects,
    connectedProviders: aiProviders.length,
    supabaseReady: isSupabaseConfigured(),
  };
}

export async function getStoredProviderKeys(): Promise<StoredProviderKey[]> {
  const user = await getOptionalUser();
  const supabase = await createSupabaseServerClient();

  if (!user || !supabase) {
    return aiProviders.map((provider) => ({
      provider: provider.id,
      maskedKey: "Not connected",
      updatedAt: "Demo mode",
    }));
  }

  const { data, error } = await supabase
    .from("creator_api_keys")
    .select("provider, encrypted_key, updated_at")
    .eq("user_id", user.id)
    .order("provider");

  if (error || !data) {
    return aiProviders.map((provider) => ({
      provider: provider.id,
      maskedKey: "Unavailable",
      updatedAt: "Needs setup",
    }));
  }

  return aiProviders.map((provider) => {
    const row = data.find((item) => item.provider === provider.id);

    if (!row?.encrypted_key) {
      return {
        provider: provider.id,
        maskedKey: "Not connected",
        updatedAt: "Not saved",
      };
    }

    let maskedKey = "Stored securely";

    try {
      maskedKey = maskSecret(decryptSecret(row.encrypted_key));
    } catch {
      maskedKey = "Stored securely";
    }

    return {
      provider: provider.id,
      maskedKey,
      updatedAt: row.updated_at ?? "Saved",
    };
  });
}
