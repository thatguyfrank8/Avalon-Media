import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { CALENDLY_SCRIPT_URL, EMAIL, PHONE, WHATSAPP } from "@/config/site";
import { strategySessionBookingUrl } from "@/lib/agency-contact";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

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
  const [calendlyLoadError, setCalendlyLoadError] = useState(false);

  useEffect(() => {
    const widget = document.querySelector<HTMLElement>(".calendly-inline-widget");
    if (!widget) return;

    const initializeWidget = () => {
      if (!window.Calendly) {
        setCalendlyLoadError(true);
        return;
      }
      if (widget.querySelector("iframe")) return;
      window.Calendly.initInlineWidget({
        url: strategySessionBookingUrl,
        parentElement: widget,
      });
    };
    let initializationFrame = 0;
    const handleScriptLoad = () => {
      initializationFrame = window.requestAnimationFrame(initializeWidget);
    };
    const handleScriptError = () => {
      setCalendlyLoadError(true);
    };
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-calendly="true"]',
    );

    if (existingScript) {
      if (window.Calendly) {
        initializeWidget();
      } else if (existingScript.dataset.failed === "true") {
        setCalendlyLoadError(true);
      } else {
        existingScript.addEventListener("load", handleScriptLoad, { once: true });
        existingScript.addEventListener("error", handleScriptError, { once: true });
        return () => {
          existingScript.removeEventListener("load", handleScriptLoad);
          existingScript.removeEventListener("error", handleScriptError);
          window.cancelAnimationFrame(initializationFrame);
        };
      }
      return;
    }

    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT_URL;
    script.async = true;
    script.dataset.calendly = "true";
    const markScriptFailed = () => {
      script.dataset.failed = "true";
      handleScriptError();
    };
    script.addEventListener("load", handleScriptLoad, { once: true });
    script.addEventListener("error", markScriptFailed, { once: true });
    document.head.appendChild(script);
    return () => {
      script.removeEventListener("load", handleScriptLoad);
      script.removeEventListener("error", markScriptFailed);
      window.cancelAnimationFrame(initializationFrame);
    };
  }, []);

  return (
    <AgencyShell>
      <PageHeader
        title="Let's Talk About What You've Built"
        subhead="Pick a time. It's free, it's 30 minutes, and nobody will pressure you."
      />
      <section className="agency-section">
        <div className="agency-container agency-contact-page">
          {strategySessionBookingUrl ? (
            <>
              <div
                id="calendly-booking"
                className="calendly-inline-widget"
                data-url={strategySessionBookingUrl}
                style={{ minWidth: "320px", height: "700px" }}
              />
              {calendlyLoadError && (
                <p role="alert">
                  The booking calendar could not load.{" "}
                  <a href={strategySessionBookingUrl} target="_blank" rel="noopener noreferrer">
                    Open Calendly directly
                  </a>
                  .
                </p>
              )}
            </>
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
