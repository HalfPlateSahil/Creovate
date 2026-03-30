import { DashboardShell } from "@/components/dashboard-shell";
import CaptionStudioClient from "./client";

export default function CaptionStudioPage() {
  return (
    <DashboardShell
      heading="Caption Studio"
      description="Write engaging captions and extract viral keywords."
    >
      <CaptionStudioClient />
    </DashboardShell>
  );
}
