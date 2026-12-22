import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  Gift,
  Layers3,
  Menu,
  Play,
  ShieldCheck,
  Utensils,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import homePhoto from "@/assets/thelma-home.jpg.asset.json";
import duskPhoto from "@/assets/thelma-dusk.jpg.asset.json";

const navigation = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
  { label: "About", href: "#about" },
];

const benefits = [
  { icon: CalendarDays, text: <>Get ahead<br />of conflicts</> },
  { icon: UsersRound, text: <>Share the load<br />with your partner</> },
  { icon: Zap, text: <>Keep work and<br />home in sync</> },
];

const storyPoints = [
  { icon: CalendarDays, text: <>One picture<br />for everyone</> },
  { icon: Check, text: <>Decisions and<br />follow-through</> },
  { icon: Layers3, text: <>Less mental<br />load, every day</> },
];

const features = [
  {
    icon: CalendarDays,
    title: "Calendar",
    description: "Bring work, home and family together",
  },
  {
    icon: Check,
    title: "Tasks & Handoffs",
    description: "Share the load and keep it moving",
  },
  {
    icon: Utensils,
    title: "Meals",
    description: "Plan dinners, build the grocery list, save time",
  },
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
    icon: Bell,
    title: "Briefings",
    description: "A short, meaningful update three times a day",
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

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <section className="hero-section" id="product">
        <div className="hero-shell page-shell">
          <header className="site-header">
            <a className="brand-lockup" href="#product" aria-label="THELMA home">
              <span className="brand-mark" aria-hidden="true" />
              <span className="brand-copy">
                <strong>THELMA</strong>
                <small>The app for working families</small>
              </span>
            </a>

            <nav className={`main-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
              {navigation.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <button className="login-button" type="button" disabled title="Login is not connected yet">
                Log in
              </button>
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
          </header>

          <div className="hero-layout">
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
              <div className="benefit-row" aria-label="What THELMA helps with">
                {benefits.map(({ icon: Icon, text }, index) => (
                  <div className="benefit-item" key={index}>
                    <Icon aria-hidden="true" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <DashboardPreview />
          </div>
        </div>
        <div className="hero-glow" aria-hidden="true" />
      </section>

      <section className="story-section" id="how-it-works">
        <svg className="section-wave story-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42 C178 18 257 98 450 78 C655 56 715 17 930 42 C1120 63 1284 22 1440 0 V110 H0 Z" />
        </svg>
        <div className="story-layout page-shell" id="about">
          <div className="story-photo-wrap">
            <div className="story-photo-backdrop" aria-hidden="true" />
            <img
              className="story-photo"
              src={homePhoto.url}
              alt="A woman taking a quiet moment to check her family plans at home"
              loading="lazy"
            />
            <span className="photo-caption">A little more room to breathe.</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow eyebrow-light">Built for real life</p>
            <h2>A more<br />manageable home.</h2>
            <p>
              THELMA catches what collides, keeps everyone in sync, and handles the everyday details
              — so you can focus on the work and people that matter most.
            </p>
            <div className="story-point-row">
              {storyPoints.map(({ icon: Icon, text }, index) => (
                <div className="story-point" key={index}>
                  <span className="story-point-icon"><Icon aria-hidden="true" /></span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <svg className="section-wave features-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H1440 V54 C1270 102 1110 68 915 49 C691 27 556 88 346 78 C187 71 91 43 0 58 Z" />
        </svg>
        <div className="page-shell features-shell">
          <div className="features-heading">
            <div>
              <p className="eyebrow eyebrow-copper">What she handles</p>
              <h2>The everyday, end to end.</h2>
            </div>
            <a className="button button-light-outline" href="#feature-grid">
              See all features <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="feature-grid" id="feature-grid">
            {features.map(({ icon: Icon, title, description, id }) => (
              <article className="feature-card" id={id} key={title}>
                <Icon className="feature-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section" id="demo">
        <img className="closing-photo" src={duskPhoto.url} alt="" loading="lazy" />
        <div className="closing-shade" aria-hidden="true" />
        <div className="closing-content page-shell">
          <p className="eyebrow eyebrow-light">Ready to take the load off?</p>
          <h2>Meet <em>THELMA.</em></h2>
          <p>The household assistant for working families.</p>
          <a className="button button-primary closing-button" href="#product">
            Explore THELMA <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <footer className="site-footer page-shell">
          <a className="footer-brand" href="#product">THELMA</a>
          <span>More room for what matters.</span>
          <a href="#security">Privacy & control</a>
        </footer>
      </section>
    </main>
  );
}

function DashboardPreview() {
  return (
    <div className="dashboard-wrap">
      <div className="dashboard-frame" role="img" aria-label="Preview of THELMA's shared household dashboard">
        <div className="dashboard-sidebar">
          <a className="dashboard-brand" href="#product" aria-label="THELMA dashboard">
            <span className="brand-mark" aria-hidden="true" />
            <span><strong>THELMA</strong><small>The app for working families</small></span>
          </a>
          <div className="dashboard-menu">
            <span className="dashboard-menu-item is-current"><CalendarDays /> Today</span>
            <span className="dashboard-menu-item"><CalendarDays /> Calendar</span>
            <span className="dashboard-menu-item"><Check /> Tasks</span>
            <span className="dashboard-menu-item"><Utensils /> Meals</span>
            <span className="dashboard-menu-item"><UsersRound /> Household</span>
            <span className="dashboard-menu-item"><UsersRound /> Circle</span>
          </div>
          <div className="dashboard-sidebar-note"><span className="online-dot" /> Everyone in sync</div>
        </div>

        <div className="dashboard-main">
          <div className="dashboard-topbar">
            <div className="dashboard-top-brand"><span className="brand-mark" aria-hidden="true" /><strong>THELMA</strong></div>
            <div className="dashboard-top-actions"><Bell /><span className="avatar avatar-one">A</span><span className="avatar avatar-two">S</span></div>
          </div>

          <div className="dashboard-greeting">
            <span className="dashboard-date">MONDAY, OCTOBER 14</span>
            <h2>Good morning.</h2>
            <p>Here&apos;s what needs your attention today.</p>
          </div>

          <div className="dashboard-overview-grid">
            <div className="dashboard-panel briefing-panel">
              <div className="dashboard-panel-heading"><span><Layers3 /> Today&apos;s briefing</span><span className="tiny-pill">3 updates</span></div>
              <div className="briefing-line"><span className="mini-icon mini-calendar"><CalendarDays /></span><span><strong>School pickup overlaps with your 4:30 meeting</strong><small>Sam can cover today</small></span><ChevronRight /></div>
              <div className="briefing-line"><span className="mini-icon mini-meal"><Utensils /></span><span><strong>Dinner is planned: lemon herb chicken</strong><small>Ingredients added to the list</small></span><ChevronRight /></div>
              <div className="briefing-line"><span className="mini-icon mini-message"><Bell /></span><span><strong>RSVP needed for Saturday</strong><small>Reply by Thursday</small></span><ChevronRight /></div>
            </div>

            <div className="dashboard-panel calendar-panel">
              <div className="dashboard-panel-heading"><span><CalendarDays /> Today</span><span className="dashboard-link">View calendar <ArrowRight /></span></div>
              <div className="calendar-event"><time>8:00 AM</time><span>Team meeting</span></div>
              <div className="calendar-event"><time>9:00 AM</time><span>Project sync</span></div>
              <div className="calendar-event is-highlighted"><time>4:00 PM</time><span>School pickup</span></div>
              <div className="calendar-event"><time>4:30 PM</time><span>Client meeting</span></div>
              <div className="calendar-event"><time>6:00 PM</time><span>Dinner at home</span></div>
            </div>
          </div>

          <div className="dashboard-lower-grid">
            <div className="dashboard-panel handoff-panel">
              <div className="dashboard-panel-heading"><span><UsersRound /> Family handoffs</span><span className="dashboard-link">View all <ArrowRight /></span></div>
              <div className="handoff-row"><span className="avatar avatar-two">S</span><span><strong>Kids to piano (Thu)</strong><small>Assigned to Sam</small></span><span className="status status-done">Confirmed</span></div>
              <div className="handoff-row"><span className="avatar avatar-one">A</span><span><strong>Grocery pickup</strong><small>Assigned to you</small></span><span className="status status-open">Open</span></div>
            </div>
            <div className="dashboard-panel meal-panel">
              <div className="dashboard-panel-heading"><span><Utensils /> This week&apos;s meals</span><span className="dashboard-link">Plan <ArrowRight /></span></div>
              <div className="meal-preview-row"><span className="meal-preview meal-one">🍋</span><span className="meal-preview meal-two">🥗</span><span className="meal-preview meal-three">🍲</span></div>
              <div className="meal-days"><span>Tue<br /><small>Lemon herb chicken</small></span><span>Wed<br /><small>Veg pasta</small></span><span>Thu<br /><small>Taco bowls</small></span></div>
            </div>
            <div className="dashboard-panel pulse-panel">
              <div className="dashboard-panel-heading"><span><Zap /> Household pulse</span><span className="dashboard-link">Today</span></div>
              <div className="pulse-content"><div className="pulse-ring"><strong>72%</strong><small>Calm</small></div><div className="pulse-legend"><span><i className="legend-complete" /> 5 completed</span><span><i className="legend-progress" /> 2 in progress</span><span><i className="legend-later" /> 2 need attention</span></div></div>
            </div>
          </div>

          <div className="dashboard-footer-note"><CircleCheck /> Your home is in good shape. One thing can wait until tomorrow.</div>
        </div>
      </div>
      <div className="dashboard-orbit orbit-one" aria-hidden="true" />
      <div className="dashboard-orbit orbit-two" aria-hidden="true" />
    </div>
  );
}