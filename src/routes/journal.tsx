import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
import { WireHeading, WireImage, WireText } from "@/components/wire";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Paul Rohanson" },
      { name: "description", content: "Stories and notes from Paul Rohanson." },
      { property: "og:title", content: "Journal — Paul Rohanson" },
      { property: "og:description", content: "Stories and notes from Paul Rohanson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pr-shell">
      <div className="pr-container pt-24">
        <div
          aria-hidden="true"
          className="grid grid-cols-1 gap-x-6 gap-y-12 opacity-40 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <WireImage ratio="3:2" label={`Article 0${i + 1}`} />
              <WireHeading lines={1} width="80%" className="mt-5" />
              <WireText lines={2} className="mt-4" />
              <WireText lines={1} width="30%" className="mt-4" />
            </div>
          ))}
        </div>

        <ComingSoon name="Journal" />
      </div>
    </div>
  );
}
