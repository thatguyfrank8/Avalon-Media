import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { workSamples } from "@/lib/agency-content";

export const Route = createFileRoute("/our-works")({
  head: () => ({
    meta: [
      { title: "Our Works | AVALON MEDIA" },
      { name: "description", content: "See what happens when a business stops blending in." },
    ],
  }),
  component: OurWorksPage,
});

function OurWorksPage() {
  usePageMeta("Our Works | AVALON MEDIA", "See what happens when a business stops blending in.");
  return (
    <AgencyShell>
      <PageHeader
        title="See What Happens When a Business Stops Blending In"
        subhead="Spoiler: it gets harder to ignore."
      />
      <section className="agency-section">
        <div className="agency-container">
          {workSamples.length === 0 ? (
            <div className="agency-empty-state">
              <p>We're adding new work here. Book a call and we'll show you what we're making.</p>
              <Link to="/contact" className="agency-button">
                Tell Us About Your Business
              </Link>
            </div>
          ) : (
            <div className="agency-work-grid">
              {workSamples.map((work) => (
                <article className="agency-work-card" key={work.title}>
                  {work.image && <img src={work.image} alt={work.title} />}
                  <span>{work.category}</span>
                  <h2>{work.title}</h2>
                  <p>{work.description}</p>
                  {work.link && (
                    <a href={work.link} target="_blank" rel="noreferrer">
                      View work
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </AgencyShell>
  );
}
