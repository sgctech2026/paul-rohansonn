import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — Paul Rohanson" },
      { name: "description", content: "Review the timepieces in your Paul Rohanson cart." },
      { property: "og:title", content: "Cart — Paul Rohanson" },
      { property: "og:description", content: "Review the timepieces in your Paul Rohanson cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Cart page</WireLabel>
    </div>
  );
}
