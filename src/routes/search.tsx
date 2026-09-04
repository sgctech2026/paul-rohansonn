import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Paul Rohanson" },
      { name: "description", content: "Search Paul Rohanson timepieces." },
      { property: "og:title", content: "Search — Paul Rohanson" },
      { property: "og:description", content: "Search Paul Rohanson timepieces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Search page</WireLabel>
    </div>
  );
}
