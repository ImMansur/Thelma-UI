import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Gift,
  Layers3,
  Menu,
  Play,
  ShieldCheck,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import homePhoto from "@/assets/thelma-home.jpg";
import duskPhoto from "@/assets/thelma-dusk.jpg";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import {
  BriefingVisual,
  CalendarVisual,
  HandoffVisual,
  MealVisual,
} from "@/components/landing/feature-visuals";
import { useCoverScroll } from "@/hooks/use-cover-scroll";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { loginUrl } from "@/lib/auth-url";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
  { label: "About", href: "#about" },
];

const benefits = [
  { icon: CalendarDays, text: "Get ahead of conflicts" },
  { icon: UsersRound, text: "Share the load with your partner" },
  { icon: Zap, text: "Keep work and home in sync" },
];

const storyPoints = [
  { icon: CalendarDays, text: "One picture for everyone" },
  { icon: Check, text: "Decisions and follow-through" },
  { icon: Layers3, text: "Less mental load, every day" },
];

const showcase = [
  {
    title: "Calendar",
    description: "Bring work, home and family together",
    visual: CalendarVisual,
    className: "is-wide",
  },
  {
    title: "Tasks & Handoffs",
    description: "Share the load and keep it moving",
    visual: HandoffVisual,
  },
  {
    title: "Meals",
    description: "Plan dinners, build the grocery list, save time",
    visual: MealVisual,
  },
  {
    title: "Briefings",
    description: "A short, meaningful update three times a day",
    visual: BriefingVisual,
    className: "is-wide is-dark",
  },
];

const moreFeatures = [
  {
    icon: Gift,
    title: "Gifts & Occasions",
    description: "Never miss a birthday, anniversary or milestone",
  },
  {
    icon: UsersRound,
    title: "Household Circle",
    description: "Include caregivers, co-parents and key family members",
  },
  {
    icon: Layers3,
    title: "Planning",
    description: "Turn an idea into a full plan — tasks, dates and reminders",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Control",
    description: "Your data, your household, with built-in boundaries",
    id: "security",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THELMA — The household operating system" },
      {
        name: "description",
        content:
          "THELMA helps working families bring calendars, meals, tasks and everyday plans together, so home and work can stay in sync.",
      },
      { property: "og:title", content: "THELMA — The household operating system" },
      {
        property: "og:description",
        content:
          "A household assistant for working families. Bring the everyday details together and make home life more manageable.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

// Matches the sticky header to the last [data-nav-tone] area to reach its bottom edge.
function useNavTone() {
  const headerRef = useRef<HTMLElement>(null);
  const [navTone, setNavTone] = useState("night");

  useEffect(() => {
    const areas = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-tone]"));
    const update = () => {
      const edge = (headerRef.current?.offsetHeight ?? 0) + 1;
      const current = areas.filter((area) => area.getBoundingClientRect().top <= edge).at(-1);
      setNavTone(current?.dataset["navTone"] ?? "night");
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, []);

  return { headerRef, navTone };
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const { headerRef, navTone } = useNavTone();
  const { heroRef, coverRef } = useCoverScroll();
  useScrollReveal();

  return (
    <main id="product">
      <header
        className={`site-header${previewReady ? "" : " is-waiting"}`}
        data-tone={navTone}
        inert={!previewReady}
        ref={headerRef}
      >
        <div className="site-header-inner page-shell">
          <a className="brand-lockup" href="#product" aria-label="THELMA home">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-copy">
              <strong>THELMA</strong>
              <small>The app for working families</small>
            </span>
          </a>

          <nav
            className={`main-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            {loginUrl && (
              <a className="nav-login" href={loginUrl}>
                Log in
              </a>
            )}
          </nav>

          <div className="header-actions">
            {loginUrl && (
              <a className="login-button" href={loginUrl}>
                Log in
              </a>
            )}
            <a className="button button-primary header-demo" href="#demo">
              Request a demo
            </a>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <section className="hero-section" data-nav-tone="night" ref={heroRef}>
        <div
          className={`hero-loading${previewReady ? " is-ready" : ""}`}
          role="status"
          aria-hidden={previewReady}
        >
          <span className="sr-only">Getting your dashboard ready</span>
        </div>
        <div className="page-shell">
          <div className={`hero-layout${previewReady ? "" : " is-waiting"}`} inert={!previewReady}>
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">The household operating system</p>
              <h1>
                Your job and your family collide every week. <em>THELMA</em> works the seam.
              </h1>
              <p className="hero-description">
                A household assistant for working families. She holds the calendar, the meals, the
                shopping, the gifts, the admin — across work and home at once — and acts on what
                matters.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#demo">
                  Request a demo <ArrowRight aria-hidden="true" />
                </a>
                <a className="button button-outline" href="#how-it-works">
                  <Play aria-hidden="true" /> Watch overview
                </a>
              </div>
              <div className="benefit-row" role="group" aria-label="What THELMA helps with">
                {benefits.map(({ icon: Icon, text }) => (
                  <div className="benefit-item" key={text}>
                    <Icon aria-hidden="true" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <DashboardPreview onSettled={setPreviewReady} />
          </div>
        </div>
      </section>

      <section className="story-section" id="how-it-works" ref={coverRef}>
        <span className="tone-marker" data-nav-tone="copper" aria-hidden="true" />
        <div className="story-layout page-shell" id="about">
          <figure className="story-figure" data-reveal>
            <img
              className="story-photo"
              src={homePhoto}
              alt="A woman taking a quiet moment to check her family plans at home"
              loading="lazy"
            />
            <figcaption>A little more room to breathe.</figcaption>
          </figure>
          <div className="story-copy" data-reveal>
            <p className="eyebrow eyebrow-light">Built for real life</p>
            <h2>A more manageable home.</h2>
            <p>
              THELMA catches what collides, keeps everyone in sync, and handles the everyday details
              — so you can focus on the work and people that matter most.
            </p>
            <ul className="story-points">
              {storyPoints.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <Icon aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <span className="tone-marker" data-nav-tone="cream" aria-hidden="true" />
        <div className="page-shell">
          <div className="features-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-copper">What she handles</p>
              <h2>The everyday, end to end.</h2>
            </div>
            <a className="button button-light-outline" href="#feature-grid">
              See all features <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="feature-grid" id="feature-grid">
            {showcase.map(({ title, description, visual: Visual, className }) => (
              <article className={cn("feature-tile", className)} data-reveal key={title}>
                <header>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </header>
                <Visual />
              </article>
            ))}
          </div>

          <div className="feature-list">
            {moreFeatures.map(({ icon: Icon, title, description, id }) => (
              <article className="feature-item" data-reveal id={id} key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section" id="demo">
        <span className="tone-marker" data-nav-tone="night" aria-hidden="true" />
        <img className="closing-photo" src={duskPhoto} alt="" loading="lazy" />
        <div className="closing-shade" aria-hidden="true" />
        <div className="closing-content page-shell" data-reveal>
          <p className="eyebrow eyebrow-light">Ready to take the load off?</p>
          <h2>
            Meet <em>THELMA.</em>
          </h2>
          <p>The household assistant for working families.</p>
          <a className="button button-primary" href="#product">
            Explore THELMA <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <footer className="site-footer page-shell">
          <a className="footer-brand" href="#product">
            THELMA
          </a>
          <span>More room for what matters.</span>
          <a href="#security">Privacy & control</a>
        </footer>
      </section>
    </main>
  );
}
