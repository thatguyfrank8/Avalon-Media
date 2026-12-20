import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { CALENDLY_URL, CALENDLY_SCRIPT_URL, EMAIL, PHONE, WHATSAPP } from "@/config/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | AVALON MEDIA" },
      { name: "description", content: "Book a free 30-minute strategy session." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  usePageMeta("Contact | AVALON MEDIA", "Book a free 30-minute strategy session.");

  useEffect(() => {
    if (!CALENDLY_URL) return;
    if (document.querySelector('script[data-calendly="true"]')) return;
    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT_URL;
    script.async = true;
    script.dataset.calendly = "true";
    document.head.appendChild(script);
  }, []);

  return (
    <AgencyShell>
      <PageHeader
        title="Let's Talk About What You've Built"
        subhead="Pick a time. It's free, it's 30 minutes, and nobody will pressure you."
      />
      <section className="agency-section">
        <div className="agency-container agency-contact-page">
          {CALENDLY_URL ? (
            <div
              className="calendly-inline-widget"
              data-url={CALENDLY_URL}
              style={{ minWidth: "320px", height: "700px" }}
            />
          ) : (
            <div className="agency-empty-state">
              <p>Choose a time for a free 30-minute strategy session.</p>
              <a
                className="agency-button"
                href={`mailto:${EMAIL}?subject=Free 30-minute strategy session`}
              >
                Email AVALON MEDIA
              </a>
            </div>
          )}
          <ol className="agency-contact-steps">
            <li>1. Pick a time.</li>
            <li>2. Tell us about your business.</li>
            <li>3. Get honest advice on what we'd do.</li>
          </ol>
          <div className="agency-direct-contact">
            <h2>Contact AVALON MEDIA directly</h2>
            <a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
            <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>Phone: {PHONE}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </AgencyShell>
  );
}
