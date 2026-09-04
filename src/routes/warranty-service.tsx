import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/warranty-service")({
  head: () => ({
    meta: [
      { title: "Warranty & Service — Paul Rohanson" },
      { name: "description", content: "Warranty coverage and servicing for Paul Rohanson watches." },
      { property: "og:title", content: "Warranty & Service — Paul Rohanson" },
      { property: "og:description", content: "Warranty coverage and servicing for Paul Rohanson watches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Warranty and service page</WireLabel>
    </div>
  );
}
