import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/collection/")({
  head: () => ({
    meta: [
      { title: "Collections — Paul Rohanson" },
      { name: "description", content: "Explore Paul Rohanson watch collections." },
      { property: "og:title", content: "Collections — Paul Rohanson" },
      { property: "og:description", content: "Explore Paul Rohanson watch collections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Collections index page</WireLabel>
    </div>
  );
}
