import { DashboardShell } from "@/components/dashboard-shell";
import YouTubeThumbnailMakerClient from "./client";

export default function YouTubeThumbnailMakerPage() {
  return (
    <DashboardShell
      heading="YouTube Thumbnail Maker"
      description="Design and edit highly detailed thumbnails using Puter's Nano Banana model. Brush over areas to regenerate them!"
    >
      <YouTubeThumbnailMakerClient />
    </DashboardShell>
  );
}
