import { DashboardShell } from "@/components/dashboard-shell";
import { ToolsBrowser } from "@/components/tools-browser";
import { toolStats } from "@/lib/product";

export const metadata = {
  title: "Tool Library — Creovate",
  description: `${toolStats.totalTools}+ AI-powered creator tools across ${toolStats.categories} categories.`,
};

export default function ToolsPage() {
  return (
    <DashboardShell
      heading="Tool Library"
      description={`${toolStats.totalTools}+ tools across ${toolStats.categories} categories — from quick writing helpers to advanced AI generators.`}
    >
      <ToolsBrowser />
    </DashboardShell>
  );
}
