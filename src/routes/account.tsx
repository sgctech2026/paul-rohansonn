import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — Paul Rohanson" },
      { name: "description", content: "Manage your Paul Rohanson account." },
      { property: "og:title", content: "Account — Paul Rohanson" },
      { property: "og:description", content: "Manage your Paul Rohanson account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Account page</WireLabel>
    </div>
  );
}
