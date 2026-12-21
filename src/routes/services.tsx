import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { FlatIcon } from "@/components/flaticon-icon";
import { services } from "@/data/services";

const pageTitle = "Services | AVALON MEDIA";
const pageDescription =
  "Marketing, technology, design, market research and SEO that make your business impossible to scroll past.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [{ title: pageTitle }, { name: "description", content: pageDescription }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  usePageMeta(pageTitle, pageDescription);
  return (
    <AgencyShell>
      <PageHeader title="Ways We Make People Notice You" subhead="And one thing we refuse to do." />
      <section className="agency-section">
        <div className="agency-container agency-service-page-grid">
          {services.map((service) => (
            <Link to={service.route} className="agency-service-page-card" key={service.slug}>
              <h2>{service.name}</h2>
              <p className="agency-service-card-intro">{service.cardIntro}</p>
              <p className="agency-service-card-body">{service.cardBody}</p>
              <ul className="agency-service-card-bullets">
                {service.cardBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <span className="agency-service-card-link">
                Learn more <FlatIcon name="arrow-up-right" size={18} />
              </span>
            </Link>
          ))}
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
