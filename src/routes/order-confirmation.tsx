import { createFileRoute } from "@tanstack/react-router";
import { WireLabel } from "@/components/wire";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Order confirmed — Paul Rohanson" },
      { name: "description", content: "Your Paul Rohanson order is confirmed." },
      { property: "og:title", content: "Order confirmed — Paul Rohanson" },
      { property: "og:description", content: "Your Paul Rohanson order is confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell flex min-h-[60vh] items-center justify-center">
      <WireLabel>Order confirmation page</WireLabel>
    </div>
  );
}
