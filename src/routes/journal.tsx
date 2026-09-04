import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Paul Rohanson" },
      { name: "description", content: "Stories and notes from Paul Rohanson." },
      { property: "og:title", content: "Journal — Paul Rohanson" },
      { property: "og:description", content: "Stories and notes from Paul Rohanson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Journal page</WireLabel>
    </div>
  );
}
