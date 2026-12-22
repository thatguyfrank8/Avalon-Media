import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { FlatIcon } from "@/components/flaticon-icon";
import type { Service } from "@/data/services";
import { strategySessionBookingUrl } from "@/lib/agency-contact";

export function ServicePage({ service }: { service: Service }) {
  usePageMeta(service.pageTitle, service.metaDescription);

  return (
    <AgencyShell showCTA={false}>
      <PageHeader title={service.headline} subhead={service.subhead} />
      <section className="agency-section agency-service-content">
        <div className="agency-container">
          <p className="agency-intro">{service.intro}</p>
          <h2 className="agency-service-section-heading">What We Do</h2>
          <div className="agency-detail-grid">
            {service.items.map(({ title, text }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="agency-section agency-service-process">
        <div className="agency-container">
          <h2>How It Works</h2>
          <ol className="agency-service-steps">
            {service.steps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <h2 className="agency-service-who-heading">Who It's For</h2>
          <p className="agency-service-who">{service.whoFor}</p>
        </div>
      </section>
      <section className="agency-section agency-refusal agency-service-good-to-know">
        <div className="agency-container">
          <h2>Good To Know</h2>
          <p>{service.goodToKnow}</p>
          <a
            href={strategySessionBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="agency-button agency-button-light agency-service-booking-cta"
          >
            Book a Free Strategy Session
            <FlatIcon name="arrow-right" size={20} className="agency-icon-light" />
          </a>
        </div>
      </section>
    </AgencyShell>
  );
}
