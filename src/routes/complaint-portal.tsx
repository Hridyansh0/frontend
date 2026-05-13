import { createFileRoute } from "@tanstack/react-router";
import ComplaintPortal from "@/components/complaintPortal"; // or relative path

export const Route = createFileRoute("/complaint-portal")({
  component: ComplaintPortal,
});