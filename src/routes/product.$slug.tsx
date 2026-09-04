import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/product/$slug")({
  head: () => ({
    meta: [
      { title: "Timepiece — Paul Rohanson" },
      { name: "description", content: "Detailed view of a Paul Rohanson timepiece." },
      { property: "og:title", content: "Timepiece — Paul Rohanson" },
      { property: "og:description", content: "Detailed view of a Paul Rohanson timepiece." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Product detail page</WireLabel>
    </div>
  );
}
