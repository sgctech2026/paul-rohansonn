import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Paul Rohanson" },
      { name: "description", content: "The story behind Paul Rohanson watchmaking." },
      { property: "og:title", content: "About — Paul Rohanson" },
      { property: "og:description", content: "The story behind Paul Rohanson watchmaking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>About page</WireLabel>
    </div>
  );
}
