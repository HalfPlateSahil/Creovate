import { DashboardShell } from "@/components/dashboard-shell";
import VideoEditorClient from "./client";

export default function VideoEditorPage() {
  return (
    <DashboardShell
      heading="Video Editor"
      description="Trim and convert videos quickly right in your browser using local processing."
    >
      <VideoEditorClient />
    </DashboardShell>
  );
}
