const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  encryptionSecret: process.env.API_KEY_ENCRYPTION_SECRET,
};

export function isSupabaseConfigured() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey);
}

export function getEnv() {
  return env;
}

export function requireSupabaseEnv() {
  if (!env.supabaseUrl || !env.supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables.");
  }

  return {
    url: env.supabaseUrl,
    anonKey: env.supabaseAnonKey,
  };
}

export function requireEncryptionSecret() {
  if (!env.encryptionSecret) {
    throw new Error("Missing API_KEY_ENCRYPTION_SECRET.");
  }

  return env.encryptionSecret;
}
