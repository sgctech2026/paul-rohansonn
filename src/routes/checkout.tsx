import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Paul Rohanson" },
      { name: "description", content: "Complete your Paul Rohanson order." },
      { property: "og:title", content: "Checkout — Paul Rohanson" },
      { property: "og:description", content: "Complete your Paul Rohanson order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Checkout page</WireLabel>
    </div>
  );
}
