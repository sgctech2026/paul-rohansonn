import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Paul Rohanson" },
      { name: "description", content: "Browse the Paul Rohanson collection of luxury timepieces." },
      { property: "og:title", content: "Shop — Paul Rohanson" },
      { property: "og:description", content: "Browse the Paul Rohanson collection of luxury timepieces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Shop page</WireLabel>
    </div>
  );
}
