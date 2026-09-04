import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Paul Rohanson" },
      { name: "description", content: "Get in touch with Paul Rohanson client services." },
      { property: "og:title", content: "Contact — Paul Rohanson" },
      { property: "og:description", content: "Get in touch with Paul Rohanson client services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Contact page</WireLabel>
    </div>
  );
}
