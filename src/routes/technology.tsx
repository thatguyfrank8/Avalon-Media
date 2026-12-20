import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology | AVALON MEDIA" },
      {
        name: "description",
        content: "AI video adverts and landing pages that make your business look sure of itself.",
      },
    ],
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  usePageMeta(
    "Technology | AVALON MEDIA",
    "AI video adverts and landing pages that make your business look sure of itself.",
  );
  return (
    <AgencyShell>
      <PageHeader
        title="How to Look Like the Big Brand in Your Market"
        subhead="You don't need their money. You need one thing they have."
      />
      <section className="agency-section">
        <div className="agency-container">
          <p className="agency-intro">
            The one thing is consistency. Same look, same voice, everywhere people find you. We use
            AI to make that fast and affordable.
          </p>
          <div className="agency-detail-grid">
            <article>
              <h2>AI Video Adverts</h2>
              <p>
                Short product and brand videos made with AI, built to stop the scroll, without the
                cost of a film crew.
              </p>
            </article>
            <article>
              <h2>Landing Pages</h2>
              <p>One focused page that turns a click into a conversation.</p>
            </article>
          </div>
        </div>
      </section>
    </AgencyShell>
  );
}
