import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, usePageMeta } from "@/components/agency-shell";
import { FlatIcon, type FlatIconName } from "@/components/flaticon-icon";
import { workSamples } from "@/lib/agency-content";
import campaignPlanning from "@/assets/campaign-planning.jpg";
import neverForgettableCampaign from "@/assets/never-forgettable-campaign.png";
import meaningOverNoiseCampaign from "@/assets/meaning-over-noise-campaign.png";
import builtOnYourValueCampaign from "@/assets/built-on-your-value-campaign.png";
import marketingStrategyIcon from "@/assets/market-strategy.png";
import competitorResearchIcon from "@/assets/competitor-research.png";
import adCopyIcon from "@/assets/ad-copy.png";
import metaAdsIcon from "@/assets/meta-ads.png";
import googleAdsIcon from "@/assets/google-ads.png";
import tiktokAdsIcon from "@/assets/tik-tok.png";
import performanceReportingIcon from "@/assets/performance-reporting.png";
import aiVideoAdvertIcon from "@/assets/video-advert.png";
import landingPageIcon from "@/assets/landing-pages.png";
import graphicalFlyerIcon from "@/assets/graphical-flyer.png";
import advertisingCreativesIcon from "@/assets/advertising-creatives.png";
import productAdIcon from "@/assets/product-ad.png";
import socialMediaContentDesignIcon from "@/assets/social-media_content_design.png";

const approachSlides = [
  {
    title: "Start with what makes you worth choosing.",
    text: "We find the truth about your business before we make it look good.",
  },
  {
    title: "Make the idea clear, bold and memorable.",
    text: "We turn that truth into an ad people can understand and remember.",
  },
  {
    title: "Keep improving what people respond to.",
    text: "We watch the results, learn quickly and make the next move clearly.",
  },
];

const serviceData: Record<
  "Marketing" | "Technology" | "Design",
  { icon: FlatIconName; intro: string; items: string[] }
> = {
  Marketing: {
    icon: "digital-marketing",
    intro: "A plan first. Then ads that reach the right people.",
    items: [
      "Marketing Strategy",
      "Market and Competitor Research",
      "Ad Copy and Scripts",
      "Meta Ads",
      "Google Ads",
      "TikTok Ads",
      "Performance Reporting",
    ],
  },
  Technology: {
    icon: "web-development",
    intro: "AI and smart pages that make a small business look sure of itself.",
    items: ["AI Video Adverts", "Landing Pages"],
  },
  Design: {
    icon: "graphic-design",
    intro: "Visuals that make people trust you at first glance.",
    items: [
      "Graphics and Promotional Flyers",
      "Advertising Creatives",
      "Product Ad Visuals",
      "Social Media Content Design",
    ],
  },
};

const marketingServiceIcons: Record<string, string> = {
  "Marketing Strategy": marketingStrategyIcon,
  "Market and Competitor Research": competitorResearchIcon,
  "Ad Copy and Scripts": adCopyIcon,
  "Meta Ads": metaAdsIcon,
  "Google Ads": googleAdsIcon,
  "TikTok Ads": tiktokAdsIcon,
  "Performance Reporting": performanceReportingIcon,
};

const technologyServiceIcons: Record<string, string> = {
  "AI Video Adverts": aiVideoAdvertIcon,
  "Landing Pages": landingPageIcon,
};

const designServiceIcons: Record<string, string> = {
  "Graphics and Promotional Flyers": graphicalFlyerIcon,
  "Advertising Creatives": advertisingCreativesIcon,
  "Product Ad Visuals": productAdIcon,
  "Social Media Content Design": socialMediaContentDesignIcon,
};

const pillars = [
  ["Never forgettable", "We don't make ads people scroll past. We make ideas that make them stop."],
  [
    "Meaning over noise",
    "Attention is easy to buy. We make it mean something, so people trust what they see.",
  ],
  [
    "Built on your value",
    "We start with what makes your business worth choosing, then show it clearly.",
  ],
];

const expectations = [
  [
    "Ideas, Not Templates",
    "Every campaign starts with your business, not a recycled format. If it could belong to anyone, we start again.",
  ],
  [
    "Attention That Means Something",
    "Views are easy to buy. We aim for the kind of attention that builds trust and leads to real enquiries.",
  ],
  [
    "Clear Before Clever",
    "We say what makes you worth choosing in words people understand and remember.",
  ],
  ["Pride in What You've Built", "Your business deserves to be presented as well as you run it."],
  [
    "Always Improving",
    "We watch what's working, test what could work better, and tell you honestly which is which.",
  ],
  [
    "Honest Partnership",
    "We don't promise sales we can't control. We agree measurable goals such as enquiries, reach and cost per customer, and report on them plainly.",
  ],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVALON MEDIA | Creative Advertising Agency in Nigeria" },
      {
        name: "description",
        content:
          "Your best deserves better. AVALON MEDIA creates bold, memorable advertising for ambitious businesses. Book a free strategy session.",
      },
      { property: "og:title", content: "AVALON MEDIA | Creative Advertising Agency in Nigeria" },
      {
        property: "og:description",
        content:
          "Your best deserves better. AVALON MEDIA creates bold, memorable advertising for ambitious businesses. Book a free strategy session.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AVALON MEDIA | Creative Advertising Agency in Nigeria" },
      {
        name: "twitter:description",
        content:
          "Your best deserves better. AVALON MEDIA creates bold, memorable advertising for ambitious businesses. Book a free strategy session.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  usePageMeta(
    "AVALON MEDIA | Creative Advertising Agency in Nigeria",
    "Your best deserves better. AVALON MEDIA creates bold, memorable advertising for ambitious businesses. Book a free strategy session.",
  );
  const [category, setCategory] = useState<"Marketing" | "Technology" | "Design">("Marketing");
  const [slide, setSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [flippedPillars, setFlippedPillars] = useState<number[]>([]);
  const current = serviceData[category];
  const togglePillar = (index: number) => {
    setFlippedPillars((flipped) =>
      flipped.includes(index) ? flipped.filter((item) => item !== index) : [...flipped, index],
    );
  };

  useEffect(() => {
    if (isHovered || hasFocus || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setSlide((currentSlide) => (currentSlide + 1) % approachSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [hasFocus, isHovered]);

  return (
    <AgencyShell>
      <section className="agency-hero" aria-labelledby="hero-title">
        <div className="agency-hero-inner">
          <span className="agency-kicker">For business owners with something good to sell</span>
          <h1 id="hero-title">How to Make Your Business Impossible to Scroll Past</h1>
          <p>
            Good businesses get ignored every day. Not because they're bad. The real reason is a
            little embarrassing.
          </p>
          <div className="agency-hero-actions">
            <Link to="/our-works" className="agency-button agency-button-light">
              See Our Work
            </Link>
            <Link to="/contact" className="agency-button">
              Book a Free Strategy Session
            </Link>
          </div>
        </div>
      </section>

      <section className="agency-showcase agency-container" aria-label="Our belief">
        <img
          src={campaignPlanning}
          alt="Team planning a marketing campaign around a table"
          fetchPriority="high"
        />
        <div className="agency-showcase-copy">
          <h2>Great businesses deserve to be seen, felt and remembered.</h2>
          <Link to="/about-us" className="agency-showcase-belief-button">
            Our belief <FlatIcon name="arrow-up-right" size={18} className="agency-icon-light" />
          </Link>
        </div>
      </section>

      <section className="agency-section">
        <div className="agency-container">
          <h2>
            What We <em>Stand For</em>
          </h2>
          <div className="agency-pillar-grid agency-three-pillar-grid">
            {pillars.map(([title, text], index) => {
              const isFlipCard = index < 3;
              const isFlipped = flippedPillars.includes(index);
              const flipImage =
                index === 0
                  ? neverForgettableCampaign
                  : index === 1
                    ? meaningOverNoiseCampaign
                    : builtOnYourValueCampaign;
              const imageAlt =
                index === 0
                  ? "Orange banana shoes with the message: Be the brand they can't forget."
                  : index === 1
                    ? "Meaning over noise manifesto artwork with pale lines and an orange divider."
                    : "Black keys with one orange key tagged brand, beside the message: Be the one they remember.";

              return (
                <article
                  className={`agency-pillar ${isFlipCard ? "agency-pillar-flip" : ""} ${isFlipped ? "is-flipped" : ""}`}
                  key={title}
                  tabIndex={isFlipCard ? 0 : undefined}
                  role={isFlipCard ? "button" : undefined}
                  aria-pressed={isFlipCard ? isFlipped : undefined}
                  aria-label={
                    isFlipCard ? `${title}. Hover or activate to view campaign artwork.` : undefined
                  }
                  onClick={isFlipCard ? () => togglePillar(index) : undefined}
                  onKeyDown={
                    isFlipCard
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            event.currentTarget.click();
                          }
                        }
                      : undefined
                  }
                >
                  {isFlipCard ? (
                    <div className="agency-pillar-flip-inner">
                      <div className="agency-pillar-flip-face agency-pillar-flip-front">
                        <div className="agency-pillar-top">
                          <span>0{index + 1}</span>
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </div>
                      <div className="agency-pillar-flip-face agency-pillar-flip-back">
                        <img src={flipImage} alt={imageAlt} />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="agency-pillar-top">
                        <span>0{index + 1}</span>
                      </div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="agency-section agency-approach">
        <div className="agency-container agency-heading-row">
          <div>
            <h2>
              Ordinary is easy to forget. <em>Your business isn't.</em>
            </h2>
          </div>
          <Link to="/services" className="agency-button agency-button-light">
            See what we do
          </Link>
        </div>
        <div
          className="agency-container agency-carousel"
          role="region"
          aria-label="Our approach"
          aria-roledescription="carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) =>
            setHasFocus(event.currentTarget.contains(document.activeElement))
          }
        >
          <div className="agency-carousel-copy" key={slide}>
            <span>0{slide + 1} / 03</span>
            <h3>{approachSlides[slide].title}</h3>
            <p>{approachSlides[slide].text}</p>
          </div>
          <div className="agency-story-controls">
            <button
              type="button"
              aria-label="Previous approach"
              onClick={() =>
                setSlide(
                  (currentSlide) =>
                    (currentSlide + approachSlides.length - 1) % approachSlides.length,
                )
              }
            >
              <FlatIcon name="arrow-left" size={20} />
            </button>
            <button
              type="button"
              aria-label="Next approach"
              onClick={() => setSlide((currentSlide) => (currentSlide + 1) % approachSlides.length)}
            >
              <FlatIcon name="arrow-right" size={20} />
            </button>
          </div>
        </div>
      </section>

      <section id="services" className="agency-section agency-services">
        <div className="agency-container">
          <h2>
            Three Ways We Make <em>People Notice You</em>
          </h2>
          <div className="agency-services-layout">
            <div className="agency-service-sidebar">
              <div role="tablist" aria-label="Service categories" className="agency-service-tabs">
                {(["Marketing", "Technology", "Design"] as const).map((name) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={category === name}
                    key={name}
                    className={`agency-service-tab ${category === name ? "is-active" : ""}`}
                    onClick={() => setCategory(name)}
                  >
                    <FlatIcon name={serviceData[name].icon} size={28} />
                    {name}
                  </button>
                ))}
              </div>
              <p>{current.intro}</p>
              <Link
                to={`/${category.toLowerCase()}`}
                className="agency-text-button agency-service-learn-button"
              >
                Learn more <FlatIcon name="arrow-up-right" size={18} />
              </Link>
            </div>
            <div className="agency-service-grid">
              {current.items.map((item) => {
                const customIcon =
                  category === "Marketing"
                    ? marketingServiceIcons[item]
                    : category === "Technology"
                      ? technologyServiceIcons[item]
                      : designServiceIcons[item];

                return (
                  <div className="agency-service-item" key={item}>
                    <span className="agency-service-icon">
                      {customIcon ? (
                        <img className="agency-service-custom-icon" src={customIcon} alt="" />
                      ) : (
                        <FlatIcon
                          name={
                            category === "Technology"
                              ? "web-development"
                              : category === "Design"
                                ? "graphic-design"
                                : "digital-marketing"
                          }
                          size={30}
                        />
                      )}
                    </span>
                    <span className="agency-service-label">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {workSamples.length > 0 && (
        <section className="agency-section agency-work">
          <div className="agency-container">
            <div className="agency-heading-row">
              <h2>
                Work <em>Worth Remembering</em>
              </h2>
              <Link to="/our-works" className="agency-button agency-button-light">
                See all work
              </Link>
            </div>
            <div className="agency-work-grid">
              {workSamples.slice(0, 3).map((work) => (
                <article className="agency-work-card" key={work.title}>
                  {work.image && <img src={work.image} alt={work.title} />}
                  <span>{work.category}</span>
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="agency-about-banner">
        <div className="agency-container">
          <h2>We believe great businesses deserve to be seen, felt and remembered.</h2>
          <p>
            AVALON MEDIA is a creative marketing and advertising agency for ambitious businesses. We
            challenge the copied, predictable way most businesses advertise and replace it with bold
            ideas, honest storytelling and campaigns people remember.
          </p>
          <Link to="/about-us" className="agency-button agency-button-light">
            About us
          </Link>
        </div>
      </section>

      <section className="agency-section agency-why">
        <div className="agency-container">
          <h2>
            What You Can <em>Expect From Us</em>
          </h2>
          <p className="agency-section-copy">
            No templates. No inflated promises. Work that does justice to what you've built.
          </p>
          <div className="agency-pillar-grid">
            {expectations.map(([title, text], index) => (
              <article className="agency-pillar" key={title}>
                <div className="agency-pillar-top">
                  <span className="agency-pillar-icon">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="agency-section agency-businesses">
        <div className="agency-container">
          <div className="agency-heading-row">
            <h2>
              Built For Businesses With <em>Something Worth Showing</em>
            </h2>
            <Link to="/contact" className="agency-button agency-button-light">
              Tell Us About Your Business
            </Link>
          </div>
          <div className="agency-business-grid">
            <article>
              <h3>Product Brands</h3>
              <p>
                You make something people should want. We turn it into advertising people stop for,
                so your product gets chosen over the one next to it.
              </p>
            </article>
            <article>
              <h3>Service Businesses</h3>
              <p>
                Your service solves real problems, but a service is hard to show. We make your value
                clear and visible, so the right customers trust you before they call.
              </p>
            </article>
          </div>
        </div>
      </section>
    </AgencyShell>
  );
}
