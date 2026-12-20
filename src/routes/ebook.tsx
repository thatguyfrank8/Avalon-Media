import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { EBOOK_URL } from "@/config/site";

export const Route = createFileRoute("/ebook")({
  head: () => ({
    meta: [
      { title: "Free Guide | AVALON MEDIA" },
      { name: "description", content: "How to make your business unforgettable." },
    ],
  }),
  component: EbookPage,
});

function EbookPage() {
  usePageMeta("Free Guide | AVALON MEDIA", "How to make your business unforgettable.");
  return (
    <AgencyShell>
      <PageHeader
        title="Free Guide: How to Make Your Business Unforgettable"
        subhead="Mistakes that quietly make good businesses forgettable. Number four hurts a little."
      />
      <section className="agency-section">
        <div className="agency-container">
          {EBOOK_URL ? (
            <div className="agency-empty-state">
              <a className="agency-button" href={EBOOK_URL} target="_blank" rel="noreferrer">
                Get the Free Guide
              </a>
            </div>
          ) : (
            <div className="agency-empty-state">
              <h2>Coming soon</h2>
              <Link to="/contact" className="agency-button">
                Talk to AVALON MEDIA
              </Link>
            </div>
          )}
        </div>
      </section>
    </AgencyShell>
  );
}
