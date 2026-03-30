import { DashboardShell } from "@/components/dashboard-shell";
import AIWorkbenchClient from "./client";

export default function AIWorkbenchPage() {
  return (
    <DashboardShell
      heading="AI Workbench"
      description="Pro workspace with dynamic model routing and full prompt control."
    >
      <AIWorkbenchClient />
    </DashboardShell>
  );
}
