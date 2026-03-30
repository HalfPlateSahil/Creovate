import { DashboardShell } from "@/components/dashboard-shell";
import PdfEditorClient from "./client";

export default function PdfEditorPage() {
  return (
    <DashboardShell
      heading="PDF Editor"
      description="Merge multiple PDF files securely right in your browser. Files never leave your device."
    >
      <PdfEditorClient />
    </DashboardShell>
  );
}
