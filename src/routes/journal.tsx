import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
import { WireHeading, WireImage, WireText } from "@/components/wire";
import { MISC } from "@/content/misc";
import { landscapeAt } from "@/data/temp-images";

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
        <ComingSoon name={MISC.journal.heading} body={MISC.journal.body} button={MISC.journal.button} />

        <div
          aria-hidden="true"
          tabIndex={-1}
          className="mt-24 grid grid-cols-1 gap-x-6 gap-y-12 opacity-25 sm:grid-cols-2 lg:grid-cols-3"
        >
          {MISC.journal.imageLabels.map((label, i) => (
            <div key={label}>
              <WireImage ratio="3:2" label={label} src={landscapeAt(i)} />
              <WireHeading lines={1} width="80%" className="mt-5" />
              <WireText lines={2} className="mt-4" />
              <WireText lines={1} width="30%" className="mt-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
