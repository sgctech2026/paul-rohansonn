import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — Paul Rohanson" },
      { name: "description", content: "Timepieces saved to your Paul Rohanson wishlist." },
      { property: "og:title", content: "Wishlist — Paul Rohanson" },
      { property: "og:description", content: "Timepieces saved to your Paul Rohanson wishlist." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Wishlist page</WireLabel>
    </div>
  );
}
