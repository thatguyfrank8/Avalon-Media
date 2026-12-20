import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

export const Route = createFileRoute("/marketing")({
  head: () => ({
    meta: [
      { title: "Marketing | AVALON MEDIA" },
      {
        name: "description",
        content:
          "Strategy, research and paid ads that put your business in front of the right people.",
      },
    ],
  }),
  component: MarketingPage,
});

function MarketingPage() {
  usePageMeta(
    "Marketing | AVALON MEDIA",
    "Strategy, research and paid ads that put your business in front of the right people.",
  );
  const items = [
    ["Marketing Strategy", "A clear plan before a single naira is spent."],
    [
      "Market and Competitor Research",
      "We study your customers and the businesses fighting for them.",
    ],
    ["Ad Copy and Scripts", "Words that sound like a person, not a brochure."],
    ["Meta Ads", "Ads built for how people actually use Meta."],
    ["Google Ads", "Ads built for how people actually search on Google."],
    ["TikTok Ads", "Ads built for how people actually use TikTok."],
    ["Performance Reporting", "Plain updates on what worked, what didn't and what we'll change."],
  ];
  return (
    <AgencyShell>
      <PageHeader
        title="How to Get the Right People Asking About Your Business"
        subhead="Hint: spending more on ads isn't it."
      />
      <section className="agency-section">
        <div className="agency-container">
          <p className="agency-intro">
            Most business owners try to be everywhere. We start with one question: who needs to hear
            about you, and what will make them care?
          </p>
          <div className="agency-detail-grid">
            {items.map(([title, text]) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AgencyShell>
  );
}
