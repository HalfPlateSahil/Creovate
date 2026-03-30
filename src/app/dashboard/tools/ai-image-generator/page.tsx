import { DashboardShell } from "@/components/dashboard-shell";
import AIImageGeneratorClient from "./client";

export default function AIImageGeneratorPage() {
  return (
    <DashboardShell
      heading="AI Image Generator"
      description="Create stunning images for free with Puter.js — no API key needed."
    >
      <AIImageGeneratorClient />
    </DashboardShell>
  );
}
