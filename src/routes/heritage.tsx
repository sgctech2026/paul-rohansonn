import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/heritage")({
  head: () => ({
    meta: [
      { title: "Heritage — Paul Rohanson" },
      { name: "description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:title", content: "Heritage — Paul Rohanson" },
      { property: "og:description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Heritage page</WireLabel>
    </div>
  );
}
