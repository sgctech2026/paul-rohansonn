import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/collection/$slug")({
  head: () => ({
    meta: [
      { title: "Collection — Paul Rohanson" },
      { name: "description", content: "A single Paul Rohanson watch collection." },
      { property: "og:title", content: "Collection — Paul Rohanson" },
      { property: "og:description", content: "A single Paul Rohanson watch collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Collection detail page</WireLabel>
    </div>
  );
}
