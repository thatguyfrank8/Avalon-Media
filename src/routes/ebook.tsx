import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, usePageMeta } from "@/components/agency-shell";
import { EBOOK_URL } from "@/config/site";

const ebookPromises = [
  {
    label: "Stand out",
    description: "Find out why customers scroll past good businesses.",
  },
  {
    label: "Be remembered",
    description: "Learn what makes people think of you first.",
  },
  {
    label: "Get referred",
    description: "See what makes customers talk about you without being asked.",
  },
];

const ebookTitle = "Free Guide | AVALON MEDIA";
const ebookDescription = "How to make your business unforgettable.";
const ebookCover = "/images/ebook/cover.webp";

export const Route = createFileRoute("/ebook")({
  head: () => ({
    meta: [
      { title: ebookTitle },
      { name: "description", content: ebookDescription },
      { property: "og:title", content: ebookTitle },
      { property: "og:description", content: ebookDescription },
      { property: "og:image", content: ebookCover },
      { name: "twitter:title", content: ebookTitle },
      { name: "twitter:description", content: ebookDescription },
      { name: "twitter:image", content: ebookCover },
    ],
  }),
  component: EbookPage,
});

function EbookPage() {
  usePageMeta(ebookTitle, ebookDescription);

  return (
    <AgencyShell className="agency-ebook-page">
      <section className="agency-ebook-hero">
        <div className="agency-container agency-ebook-hero-grid">
          <div className="agency-ebook-copy">
            {!EBOOK_URL && <span className="agency-ebook-badge">Coming soon</span>}
            <h1>Free Guide: How to Make Your Business Unforgettable</h1>
            <p>
              Mistakes that quietly make good businesses forgettable. Number four hurts a little.
            </p>
            {EBOOK_URL ? (
              <a
                className="agency-button"
                href={EBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get the Free Guide
              </a>
            ) : (
              <Link to="/contact" className="agency-button">
                Talk to AVALON MEDIA
              </Link>
            )}
          </div>
          <figure className="agency-ebook-book" aria-label="The AVALON MEDIA guide cover">
            <div className="agency-ebook-book-float">
              <div className="agency-ebook-cover-wrap">
                <img
                  src={ebookCover}
                  alt="Cover of the AVALON MEDIA guide: How to Make Your Business Unforgettable"
                  width={1600}
                  height={2259}
                  loading="eager"
                />
              </div>
            </div>
          </figure>
        </div>
      </section>
      <LightUpSection />
      <section className="agency-ebook-promises" aria-label="What you'll gain">
        <div className="agency-container agency-ebook-promises-grid">
          {ebookPromises.map((promise) => (
            <article className="agency-ebook-promise" key={promise.label}>
              <h3>{promise.label}</h3>
              <p>{promise.description}</p>
            </article>
          ))}
        </div>
      </section>
    </AgencyShell>
  );
}

function LightUpSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isLit, setIsLit] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setIsLit(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="agency-ebook-light-up" ref={sectionRef}>
      <div className="agency-container">
        <h2>Be the one that lights up.</h2>
        <p>Most businesses look the same. Be the one people remember.</p>
        <div className="agency-ebook-bulbs" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <svg
              className={`agency-ebook-bulb${index === 2 ? ` is-center${isLit ? " is-lit" : ""}` : ""}`}
              key={index}
              viewBox="0 0 64 84"
              focusable="false"
            >
              <path
                className="agency-ebook-bulb-glass"
                d="M32 6.5a21 21 0 0 0-13.2 37.3c3.1 2.5 5.2 6.1 5.9 10.1h14.6c.7-4 2.8-7.6 5.9-10.1A21 21 0 0 0 32 6.5Z"
              />
              <path
                className="agency-ebook-bulb-base"
                d="M24.7 57h14.6v4H24.7zM26.5 64h11M28.5 70h7"
              />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
