import { DashboardShell } from "@/components/dashboard-shell";
import ScriptBuilderClient from "./client";

export default function ScriptBuilderPage() {
  return (
    <DashboardShell
      heading="Video Script Builder"
      description="Draft structured scripts with hook, body, and CTA."
    >
      <ScriptBuilderClient />
    </DashboardShell>
  );
}
