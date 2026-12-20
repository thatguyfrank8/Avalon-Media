import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

export const Route = createFileRoute("/design")({
  head: () => ({
    meta: [
      { title: "Design | AVALON MEDIA" },
      {
        name: "description",
        content: "Graphics and ad creatives that earn trust at first glance.",
      },
    ],
  }),
  component: DesignPage,
});

function DesignPage() {
  usePageMeta(
    "Design | AVALON MEDIA",
    "Graphics and ad creatives that earn trust at first glance.",
  );
  const items = [
    "Graphics and Promotional Flyers",
    "Advertising Creatives",
    "Product Ad Visuals",
    "Social Media Content Design",
  ];
  return (
    <AgencyShell>
      <PageHeader
        title="How to Make Customers Trust You Before They Read a Word"
        subhead="It happens fast. Most brands waste it."
      />
      <section className="agency-section">
        <div className="agency-container">
          <p className="agency-intro">
            People judge in a few seconds. A messy flyer or a copied look tells them you're not
            serious. We design so the first glance does the work.
          </p>
          <div className="agency-detail-grid">
            {items.map((title) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>Clear, consistent design made to earn attention and trust.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AgencyShell>
  );
}
