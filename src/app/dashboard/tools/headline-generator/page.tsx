import { DashboardShell } from "@/components/dashboard-shell";
import HeadlineGeneratorClient from "./client";

export default function HeadlineGeneratorPage() {
  return (
    <DashboardShell
      heading="Headline Generator"
      description="Instantly generate high-converting hooks and titles."
    >
      <HeadlineGeneratorClient />
    </DashboardShell>
  );
}
