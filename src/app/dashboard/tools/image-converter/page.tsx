import { DashboardShell } from "@/components/dashboard-shell";
import ImageConverterClient from "./client";

export default function ImageConverterPage() {
  return (
    <DashboardShell
      heading="Image Converter"
      description="Convert images between formats (PNG, JPG, WebP) directly in your browser without uploading to any server."
    >
      <ImageConverterClient />
    </DashboardShell>
  );
}
