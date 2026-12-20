import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us | AVALON MEDIA" },
      {
        name: "description",
        content: "Good businesses shouldn't be invisible. Here's what we believe.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  usePageMeta(
    "About Us | AVALON MEDIA",
    "Good businesses shouldn't be invisible. Here's what we believe.",
  );
  return (
    <AgencyShell>
      <PageHeader
        title="Good Businesses Shouldn't Be Invisible"
        subhead="We got tired of watching it happen."
      />
      <section className="agency-section">
        <div className="agency-container agency-detail-grid">
          <article>
            <h2>What we believe</h2>
            <p>Great businesses deserve to be seen, felt and remembered.</p>
          </article>
          <article>
            <h2>What we're against</h2>
            <p>Ads that look like every other ad. Ordinary is easy to forget.</p>
          </article>
          <article>
            <h2>How we work</h2>
            <p>Bold ideas. Plain talk. No loud promises. We'd rather show you than shout at you.</p>
          </article>
        </div>
      </section>
      <section className="agency-refusal">
        <div className="agency-container">
          <h2>Because what you've built deserves better.</h2>
        </div>
      </section>
    </AgencyShell>
  );
}
