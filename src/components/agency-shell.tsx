import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { FlatIcon } from "@/components/flaticon-icon";
import { EMAIL, PHONE, SOCIAL_LINKS, WHATSAPP } from "@/config/site";
import { services } from "@/data/services";
import { strategySessionBookingUrl } from "@/lib/agency-contact";
import { posts } from "@/lib/agency-content";
import avalonMark from "@/assets/avalon-mark.png";
import whatsappIcon from "@/assets/whatsapp.png";
import linkedinIcon from "@/assets/social-linkedin.png";
import facebookIcon from "@/assets/social-facebook.png";
import instagramIcon from "@/assets/social-instagram.png";

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const setMeta = (attribute: "name" | "property", key: string, value: string) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
  }, [title, description]);
}

export function PageHeader({
  eyebrow,
  title,
  subhead,
}: {
  eyebrow?: string;
  title: ReactNode;
  subhead: string;
}) {
  return (
    <section className="agency-page-header">
      <div className="agency-container">
        {eyebrow && <span className="agency-kicker">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{subhead}</p>
      </div>
    </section>
  );
}

function AgencyCTA() {
  return (
    <section className="agency-contact">
      <div className="agency-container">
        <h2>
          Your Best Deserves Better. <em>Let's Show It.</em>
        </h2>
        <p>
          Start with a free 30-minute strategy session. We'll talk about what you've built and how
          to make people notice it.
        </p>
        <a
          href={strategySessionBookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="agency-button agency-button-light"
        >
          Book a Free Strategy Session
          <FlatIcon name="arrow-right" size={20} className="agency-icon-light" />
        </a>
      </div>
    </section>
  );
}

export function AgencyShell({
  children,
  className = "",
  showCTA = true,
}: {
  children: ReactNode;
  className?: string;
  showCTA?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState<"services" | "resources" | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const postsVisible = posts.length > 0;
  const ebookVisible = true;
  const serviceNavActive =
    pathname === "/services" || services.some((service) => pathname === service.route);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setMenuOpen(false);
    setDropdown(null);
  }, [pathname]);

  const closeNav = () => {
    setMenuOpen(false);
    setDropdown(null);
  };
  const isActive = (path: string) => pathname === path;

  return (
    <main className={`agency-shell dark ${className}`.trim()}>
      <a className="agency-skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="agency-header">
        <div className="agency-container agency-header-inner">
          <Link to="/" className="agency-brand" aria-label="AVALON MEDIA home" onClick={closeNav}>
            <img
              className="agency-header-logo"
              src={avalonMark}
              alt="AVALON MEDIA"
              width="60"
              height="60"
            />
            <span>AVALON MEDIA</span>
          </Link>
          <nav className="agency-desktop-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`agency-nav-trigger ${serviceNavActive ? "is-active" : ""}`}
              aria-expanded={dropdown === "services"}
              onClick={() => setDropdown(dropdown === "services" ? null : "services")}
            >
              <Link to="/services" onClick={(event) => event.stopPropagation()}>
                Services
              </Link>
              <FlatIcon name="chevron-down" size={14} className="agency-icon-light" />
            </button>
            {dropdown === "services" && (
              <div className="agency-mega-menu">
                {services.map((service) => (
                  <Link to={service.route} key={service.slug}>
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
            <Link className={isActive("/our-works") ? "is-active" : ""} to="/our-works">
              Our Works
            </Link>
            <Link className={isActive("/about-us") ? "is-active" : ""} to="/about-us">
              About Us
            </Link>
            <button
              type="button"
              className="agency-nav-trigger"
              aria-expanded={dropdown === "resources"}
              onClick={() => setDropdown(dropdown === "resources" ? null : "resources")}
            >
              Resources <FlatIcon name="chevron-down" size={14} className="agency-icon-light" />
            </button>
            {dropdown === "resources" && (
              <div className="agency-resource-menu">
                {postsVisible && <Link to="/blog">Blog</Link>}
                <Link to="/ebook">Ebook</Link>
              </div>
            )}
            <Link className={isActive("/contact") ? "is-active" : ""} to="/contact">
              Contact
            </Link>
          </nav>
          <Link to="/contact" className="agency-button agency-header-cta">
            Let's Talk
          </Link>
          <button
            type="button"
            className="agency-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FlatIcon name={menuOpen ? "close" : "menu"} size={23} className="agency-icon-light" />
          </button>
        </div>
        {menuOpen && (
          <nav className="agency-mobile-nav" aria-label="Mobile navigation">
            <Link to="/services" onClick={closeNav}>
              Services
            </Link>
            {services.map((service) => (
              <Link
                className="agency-mobile-subnav"
                to={service.route}
                key={service.slug}
                onClick={closeNav}
              >
                {service.name}
              </Link>
            ))}
            <Link to="/our-works" onClick={closeNav}>
              Our Works
            </Link>
            <Link to="/about-us" onClick={closeNav}>
              About Us
            </Link>
            {postsVisible && (
              <Link to="/blog" onClick={closeNav}>
                Blog
              </Link>
            )}
            <Link to="/ebook" onClick={closeNav}>
              Ebook
            </Link>
            <Link to="/contact" onClick={closeNav}>
              Contact
            </Link>
            <Link to="/contact" className="agency-button" onClick={closeNav}>
              Let's Talk
            </Link>
          </nav>
        )}
      </header>
      <div id="main-content">{children}</div>
      {showCTA && <AgencyCTA />}
      <footer className="agency-footer">
        <div className="agency-container">
          <div className="agency-footer-top">
            <Link to="/" className="agency-brand">
              <img src={avalonMark} alt="AVALON MEDIA" />
              <span>AVALON MEDIA</span>
            </Link>
            <p>
              Your best deserves better.
              <br />
              Because what you've built deserves better.
            </p>
          </div>
          <div className="agency-footer-grid">
            <div>
              <h3>Company</h3>
              <Link to="/about-us">About Us</Link>
              <Link to="/our-works">Our Works</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h3>Services</h3>
              {services.map((service) => (
                <Link to={service.route} key={service.slug}>
                  {service.name}
                </Link>
              ))}
            </div>
            <div>
              <h3>Who We Work With</h3>
              <span>Fashion and Clothing</span>
              <span>Skincare and Beauty</span>
              <span>Food and Beverage</span>
              <span>Electronics and Furniture</span>
              <span>Real Estate</span>
              <span>Events</span>
              <span>Education</span>
              <span>Logistics</span>
            </div>
            {(postsVisible || ebookVisible) && (
              <div>
                <h3>Resources</h3>
                {postsVisible && <Link to="/blog">Blog</Link>}{" "}
                {ebookVisible && <Link to="/ebook">Ebook</Link>}
              </div>
            )}
            <div className="agency-footer-contact">
              <h3>Contact Us</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>{PHONE}</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <div className="agency-social-links">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <img src={linkedinIcon} alt="" />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <img src={instagramIcon} alt="" />
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <img src={facebookIcon} alt="" />
                </a>
              </div>
            </div>
          </div>
          <div className="agency-footer-bottom">
            <span>© {new Date().getFullYear()} AVALON MEDIA. All rights reserved.</span>
            <a href="#main-content">Back to top</a>
          </div>
        </div>
      </footer>
      <a
        className="agency-whatsapp-float"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <img src={whatsappIcon} alt="" />
      </a>
    </main>
  );
}
