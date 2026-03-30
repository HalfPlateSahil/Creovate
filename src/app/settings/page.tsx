import { CheckCircle2, Circle, Clock } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ProviderKeyForm } from "@/components/provider-key-form";
import { aiProviders } from "@/lib/product";
import { getStoredProviderKeys } from "@/lib/supabase/data";

export default async function SettingsPage() {
  const providerKeys = await getStoredProviderKeys();

  const UNCONNECTED = new Set(["Not connected", "Unavailable", "Demo mode"]);
  const savedMap = Object.fromEntries(
    providerKeys
      .filter((k) => !UNCONNECTED.has(k.maskedKey))
      .map((k) => [k.provider, k])
  );

  return (
    <DashboardShell
      heading="API Key Vault"
      description="Store your AI provider keys once. They're encrypted with AES-256-GCM and used automatically across every AI tool."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left: provider status */}
        <div className="space-y-3">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Provider status
            </p>
            <p className="text-sm text-slate-400">
              {providerKeys.length === 0
                ? "No keys saved yet. Add a key on the right to get started."
                : `${providerKeys.length} of ${aiProviders.length} providers connected.`}
            </p>
          </div>

          {aiProviders.map((provider) => {
            const saved = savedMap[provider.id];
            return (
              <div
                key={provider.id}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  {saved ? (
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="size-4 text-slate-600 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-white">{provider.name}</p>
                    <p className="text-xs text-slate-500">
                      {saved ? saved.maskedKey : "No key saved"}
                    </p>
                  </div>
                </div>
                {saved && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="size-3" />
                    {saved.updatedAt}
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-4 text-xs text-slate-500">
            <p className="font-semibold text-slate-400 mb-1">Security</p>
            <p className="leading-5">
              Keys are encrypted server-side with AES-256-GCM before storage. They are never logged or sent to any third party. Row-level security ensures only you can read your own keys.
            </p>
          </div>
        </div>

        {/* Right: add/update keys */}
        <div className="space-y-3">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Add or update keys
            </p>
            <p className="text-sm text-slate-400">
              Saving a key will overwrite any existing key for that provider.
            </p>
          </div>
          <ProviderKeyForm />
        </div>
      </div>
    </DashboardShell>
  );
}
