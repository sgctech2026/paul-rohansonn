import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";
import { WireHeading, WireImage, WireText } from "@/components/wire";
import { MISC } from "@/content/misc";

const NAV = ["Orders", "Addresses", "Wishlist", "Details", "Sign out"];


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
    <div className="pr-shell">
      <div className="pr-container pt-24">
        <ComingSoon name={MISC.account.heading} body={MISC.account.body} button={MISC.account.button} />

        <div aria-hidden="true" tabIndex={-1} className="mt-24 grid grid-cols-1 gap-10 opacity-25 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <ul className="flex flex-col">
              {NAV.map((label) => (
                <li key={label} className="border-b border-hairline py-4 text-body text-silver">
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-9">
            <div className="flex flex-col gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-start gap-6 border-b border-hairline pb-8">
                  <div className="w-16 shrink-0">
                    <WireImage ratio="1:1" label={`Order 0${i + 1}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <WireHeading lines={1} width="50%" />
                    <WireText lines={2} className="mt-4" />
                    <WireText lines={1} width="20%" className="mt-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ComingSoon name={MISC.account.heading} body={MISC.account.body} button={MISC.account.button} />
      </div>
    </div>
  );
}
