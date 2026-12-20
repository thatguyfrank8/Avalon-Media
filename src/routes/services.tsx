import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | AVALON MEDIA" },
      {
        name: "description",
        content:
          "Marketing, technology and design that make your business impossible to scroll past.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  usePageMeta(
    "Services | AVALON MEDIA",
    "Marketing, technology and design that make your business impossible to scroll past.",
  );
  return (
    <AgencyShell>
      <PageHeader
        title="Three Ways We Make People Notice You"
        subhead="And one thing we refuse to do."
      />
      <section className="agency-section">
        <div className="agency-container agency-service-page-grid">
          <article>
            <h2>Marketing</h2>
            <p>A plan first. Then ads that reach the right people.</p>
            <Link to="/marketing" className="agency-text-button">
              Learn more
            </Link>
          </article>
          <article>
            <h2>Technology</h2>
            <p>AI and smart pages that make a small business look sure of itself.</p>
            <Link to="/technology" className="agency-text-button">
              Learn more
            </Link>
          </article>
          <article>
            <h2>Design</h2>
            <p>Visuals that make people trust you at first glance.</p>
            <Link to="/design" className="agency-text-button">
              Learn more
            </Link>
          </article>
        </div>
      </section>
      <section className="agency-section agency-refusal">
        <div className="agency-container">
          <h2>The one thing we refuse to do</h2>
          <p>
            We won't promise you sales we can't control. We promise honest work, clear goals and
            plain reports.
          </p>
        </div>
      </section>
    </AgencyShell>
  );
}
