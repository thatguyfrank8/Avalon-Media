import { createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";

type AboutSection = {
  id: string;
  label: string;
  statement: string;
  body: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
};

const aboutSections: AboutSection[] = [
  {
    id: "who-we-are",
    label: "Who We Are",
    statement: "We're a creative agency that doesn't like boring.",
    body: "AVALON MEDIA helps ambitious businesses get noticed, trusted and remembered. We do it with strategy, AI video, design and paid ads. We're based in Nigeria, and we're built for business owners who've worked hard and want their marketing to show it.",
    image: "",
    imageAlt: "",
    imageSide: "right",
  },
  {
    id: "what-we-believe",
    label: "What We Believe",
    statement: "Great businesses deserve to be seen, felt and remembered.",
    body: "A good product shouldn't get lost because the ad was dull. If you've built something that helps people, the world should know about it. And people should feel something when they see it, not just scroll past.",
    image: "/images/about/believe.webp",
    imageAlt: "A glowing orange sphere resting in darkness.",
    imageSide: "right",
  },
  {
    id: "what-we-are-against",
    label: "What We're Against",
    statement: "Ordinary is easy to forget.",
    body: "We're against ads that look like every other ad. Copied ideas. Loud promises nobody can keep. Marketing that gets seen for a second and forgotten by lunch. Your business isn't ordinary, so your marketing shouldn't be either.",
    image: "/images/about/against.webp",
    imageAlt: "Dark abstract artwork representing uninspired advertising.",
    imageSide: "left",
  },
  {
    id: "our-mission",
    label: "Our Mission",
    statement: "To make valuable businesses impossible to forget.",
    body: "We do it with bold ideas, honest storytelling and ads that mean something. We tell the truth about what you offer, and we make sure the right people feel it.",
    image: "",
    imageAlt: "",
    imageSide: "right",
  },
  {
    id: "our-vision",
    label: "Our Vision",
    statement: "A world where good businesses never have to stay invisible.",
    body: "We want to be the creative team business owners trust when they're ready to stand out. We're starting in Nigeria. We want to help great businesses everywhere.",
    image: "/images/about/vision.webp",
    imageAlt: "An empty road leading toward an orange horizon at dusk.",
    imageSide: "right",
  },
];

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us | AVALON MEDIA" },
      {
        name: "description",
        content: "Good businesses shouldn't be invisible. Here's what we believe.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  usePageMeta(
    "About Us | AVALON MEDIA",
    "Good businesses shouldn't be invisible. Here's what we believe.",
  );

  return (
    <AgencyShell className="agency-shell-about">
      <div className="agency-about-page">
        <PageHeader
          title="Good Businesses Shouldn't Be Invisible"
          subhead="We got tired of watching it happen."
        />
        {aboutSections.map((section) => (
          <section
            className={[
              "agency-about-section",
              section.image ? "has-image" : "is-centered",
              `image-${section.imageSide}`,
              section.id === "our-mission" ? "is-mission" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-statement`}
          >
            <div className="agency-container agency-about-section-inner">
              <div className="agency-about-copy">
                <p className="agency-about-label">{section.label}</p>
                <h2 id={`${section.id}-statement`}>{section.statement}</h2>
                <p className="agency-about-body">{section.body}</p>
              </div>
              {section.image && (
                <img
                  className="agency-about-image"
                  src={section.image}
                  alt={section.imageAlt}
                  width="1790"
                  height="2240"
                  loading="lazy"
                />
              )}
            </div>
          </section>
        ))}
        <section className="agency-about-closing">
          <div className="agency-container">
            <p>Because what you've built deserves better.</p>
          </div>
        </section>
      </div>
    </AgencyShell>
  );
}
