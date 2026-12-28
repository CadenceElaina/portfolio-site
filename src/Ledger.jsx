import { useEffect, useRef, useState } from "react";
import {
  NAV_LINKS,
  SECTION_IDS,
  PROJECT_ANCHORS,
  PROFILE,
  HIGHLIGHTS,
  ABOUT,
  COURSES,
  RESEARCH,
  PROJECTS,
  DEV_ANCHORS,
  IN_DEVELOPMENT,
  SKILLS,
  CONTACT_BLURB,
} from "./content";
import {
  useActiveSection,
  useScrolled,
  useReveal,
  useBodyBackground,
  usePersistentState,
  REDUCED_MOTION,
  MotionContext,
  pad,
} from "./hooks";
import Carousel from "./components/Carousel";
import StackDiagram from "./components/StackDiagram";
import WaveField from "./components/WaveField";
import "./ledger.css";

// Background palettes: page ground plus wave colours (primary first, then accents).
// Grounds within a theme share a similar lightness so text contrast holds all cycle.
const LIGHT_PALETTES = [
  { bg: "#f5f1e8", colors: ["#1d5b43", "#9cc3ad", "#d4a95a"], alpha: 0.13 },
  { bg: "#eef2ea", colors: ["#2f6d55", "#a9c7b8", "#e0a37c"], alpha: 0.13 },
  { bg: "#edf0f4", colors: ["#2d4f7c", "#aebfd6", "#e3b25d"], alpha: 0.13 },
  { bg: "#f6eeea", colors: ["#8a3b2e", "#e0b9ab", "#8fb3a0"], alpha: 0.13 },
];

const DARK_PALETTES = [
  { bg: "#0f1714", colors: ["#2e7d5b", "#1d5b43", "#c9a45c"], alpha: 0.2 },
  { bg: "#0f1420", colors: ["#3b64a0", "#23406e", "#d07a52"], alpha: 0.2 },
  { bg: "#17111c", colors: ["#7a4f8f", "#4a2b5e", "#d9a441"], alpha: 0.2 },
  { bg: "#1a1310", colors: ["#a3563a", "#6b3420", "#6fa08a"], alpha: 0.2 },
];

const systemTheme = () =>
  window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  sun: "M12 4V2M12 22v-2M4 12H2M22 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z",
  pause: "M9 5v14M15 5v14",
  play: "M8 5l11 7-11 7V5Z",
};

function Nav({ theme, setTheme, motion, setMotion }) {
  const active = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header className={`lg-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="lg-container lg-nav-inner">
        <a href="#top" className="lg-wordmark">
          Cadence Anderson
        </a>
        <button
          className="lg-menu"
          aria-expanded={open}
          aria-controls="lg-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="lg-links" className={`lg-links${open ? " is-open" : ""}`} aria-label="Primary">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "is-active" : undefined}
              aria-current={active === l.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="lg-links-num">{pad(i)}</span>
              {l.label}
            </a>
          ))}
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="lg-resume">
            Resume
          </a>
        </nav>
        <div className="lg-tools">
          <button
            className="lg-tool lg-motion"
            onClick={() => setMotion(!motion)}
            aria-label="Animations"
            aria-pressed={motion}
            title={motion ? "Turn off animations" : "Turn on animations"}
          >
            <Icon d={motion ? ICONS.pause : ICONS.play} />
            <span>Animations {motion ? "on" : "off"}</span>
          </button>
          <button
            className="lg-tool"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            <Icon d={theme === "dark" ? ICONS.sun : ICONS.moon} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="lg-hero" id="top">
      <div className="lg-container lg-hero-grid">
        <div>
          <p className="lg-eyebrow">{PROFILE.role}</p>
          <h1 className="lg-hero-title">Cadence Anderson</h1>
          <p className="lg-hero-lede">{PROFILE.tagline}</p>
          <div className="lg-actions">
            <a className="lg-btn lg-btn-primary" href="#projects">
              Selected work
            </a>
            <a className="lg-btn" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
              Resume (PDF)
            </a>
          </div>
        </div>
        <dl className="lg-ledger">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Section({ id, index, title, children, className = "" }) {
  const ref = useReveal();
  const label = NAV_LINKS.find((l) => l.id === id).label;
  return (
    <section id={id} ref={ref} className={`lg-section lg-reveal ${className}`}>
      <div className="lg-container">
        <div className="lg-section-head">
          <span className="lg-section-num">{pad(index)}</span>
          <div>
            <p className="lg-eyebrow">{label}</p>
            <h2>{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

const COURSE_PANELS = [
  { label: "Relevant coursework", items: COURSES.completed },
  { label: `Currently taking · ${COURSES.current.term}`, items: COURSES.current.items },
];

function CourseRows({ items, className = "" }) {
  return (
    <ul className={`lg-rows ${className}`}>
      {items.map((c) => (
        <li key={c.code}>
          <span className="lg-course-code">{c.code}</span>
          {c.title}
        </li>
      ))}
    </ul>
  );
}

// Cross-fades between completed and current courses every 6s (held while hovered
// or focused). With animations off, both lists show stacked.
function Coursework({ animate }) {
  const [shown, setShown] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!animate || held) return;
    const timer = setTimeout(() => setShown((s) => (s + 1) % COURSE_PANELS.length), 6000);
    return () => clearTimeout(timer);
  }, [animate, held, shown]);

  if (!animate) {
    return (
      <div className="lg-courses">
        {COURSE_PANELS.map((p) => (
          <div key={p.label} className="lg-course-block">
            <p className="lg-eyebrow">{p.label}</p>
            <CourseRows items={p.items} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="lg-courses"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
      }}
    >
      <div className="lg-course-tabs">
        {COURSE_PANELS.map((p, i) => (
          <button
            key={p.label}
            className={i === shown ? "is-active" : undefined}
            aria-pressed={i === shown}
            onClick={() => setShown(i)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="lg-course-stage" aria-live="polite">
        {COURSE_PANELS.map((p, i) => (
          <CourseRows key={p.label} items={p.items} className={i === shown ? "is-shown" : undefined} />
        ))}
      </div>
    </div>
  );
}

function About({ motion }) {
  return (
    <Section id="about" index={0} title="Background">
      <div className="lg-about lg-indent">
        <div className="lg-prose">
          {ABOUT.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <Coursework animate={motion} />
      </div>
    </Section>
  );
}

function Research() {
  return (
    <Section id="research" index={1} title={RESEARCH.title}>
      <div className="lg-indent">
        <div className="lg-research-grid">
          <div>
            <p className="lg-eyebrow lg-status">
              <span className="lg-dot" aria-hidden="true" />
              {RESEARCH.status}
            </p>
            <p className="lg-research-lead">{RESEARCH.lead}</p>
          </div>
          <ol className="lg-threads">
            {RESEARCH.threads.map((t, i) => (
              <li key={t.title}>
                <span className="lg-thread-num">R.{pad(i)}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <blockquote className="lg-principle">{RESEARCH.principle}</blockquote>
        <p className="lg-principle-note">{RESEARCH.closing}</p>
      </div>
    </Section>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="lg-case-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">
          Live ↗
        </a>
      )}
      {project.video && (
        <a href={project.video} target="_blank" rel="noopener noreferrer">
          Demo video ↗
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          Source ↗
        </a>
      )}
    </div>
  );
}

function CaseStudy({ project, index, prefix = "P" }) {
  return (
    <article className="lg-case" id={`project-${project.id}`}>
      <header className="lg-case-head">
        <div>
          <p className="lg-eyebrow">
            <span className="lg-case-num">{prefix}.{pad(index)}</span> · {project.category}
          </p>
          <h3>{project.title}</h3>
          <p className="lg-case-summary">{project.summary}</p>
        </div>
        <ProjectLinks project={project} />
      </header>

      {/* Two columns so a whole project fits one screen: visuals left, text right.
          Below 1180px the columns collapse and CSS reorders the stack to the end. */}
      <div className="lg-case-grid">
        <div className="lg-case-media">
          <Carousel images={project.images} title={project.title} thumbs className="lg-car" />
          {!project.stats && <p className="lg-sample">Screens show sample data</p>}
          <div className="lg-case-stack">
            <p className="lg-eyebrow">Stack</p>
            <StackDiagram stack={project.stack} tested={project.tested} className="lg-stk" />
          </div>
        </div>
        <div className="lg-case-text">
          {project.stats && (
            <dl className="lg-figures">
              {project.stats.map((s) => (
                <div key={s.label}>
                  <dd>{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <p className="lg-eyebrow">{project.stats ? "What I built" : "What I’m working on"}</p>
          <ul className="lg-bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

const GROUPS = {
  shipped: { label: "Deployed", items: PROJECTS, anchors: PROJECT_ANCHORS, prefix: "P" },
  dev: { label: "Developing", items: IN_DEVELOPMENT, anchors: DEV_ANCHORS, prefix: "D" },
};

// Sticky project index beside the case studies, one list per group shown.
function CaseList({ group, anchors }) {
  const { items, prefix } = GROUPS[group];
  const active = useActiveSection(anchors, 0.4) ?? anchors[0];
  return (
    <div className="lg-projects">
      <nav className="lg-proj-index" aria-label="Projects">
        <p className="lg-eyebrow">Index</p>
        <ol>
          {items.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#${anchors[i]}`}
                className={active === anchors[i] ? "is-active" : undefined}
                aria-current={active === anchors[i] ? "location" : undefined}
              >
                <span className="lg-proj-num">
                  {prefix}.{pad(i)}
                </span>
                <span className="lg-proj-title">{p.title}</span>
                <span className="lg-proj-cat">{p.category.replace(" \u00b7 In development", "")}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="lg-cases">
        {items.map((p, i) => (
          <CaseStudy key={p.id} project={p} index={i} prefix={prefix} />
        ))}
      </div>
    </div>
  );
}

// Deployed and developing work as two tabs, opening on deployed. With auto-switch
// on, they trade places every DWELL ms, but only while the tabs are fully on
// screen and nobody is pointing at or focused in the projects, so it never moves
// what someone is reading.
const DWELL = 10000;
const FADE_OUT = 400;

function Projects({ motion }) {
  const [view, setView] = useState("shipped");
  const [leaving, setLeaving] = useState(false);
  const [wanted, setWanted] = usePersistentState("lg-auto-switch", true);
  const [picked, setPicked] = useState(false); // choosing a tab stops it for this visit
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const tabs = useRef(null);
  const fade = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.99), { threshold: [0, 0.99] });
    observer.observe(tabs.current);
    return () => {
      observer.disconnect();
      clearTimeout(fade.current);
    };
  }, []);

  const show = (next) => {
    clearTimeout(fade.current);
    if (next === view || !motion) {
      setLeaving(false);
      setView(next);
      return;
    }
    setLeaving(true);
    fade.current = setTimeout(() => {
      setView(next);
      setLeaving(false);
    }, FADE_OUT);
  };

  const auto = motion && wanted && !picked;
  const running = auto && seen && !held && !leaving;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => show(view === "shipped" ? "dev" : "shipped"), DWELL);
    return () => clearTimeout(timer);
    // show() reads only what these two already cover.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, view]);

  const hold = {
    onPointerEnter: (e) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: (e) => e.target.matches(":focus-visible") && setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <Section id="projects" index={2} title="Selected work">
      <div ref={tabs} className="lg-views">
        <div className="lg-view-tabs" {...hold}>
          {Object.entries(GROUPS).map(([key, g]) => (
            <button
              key={key}
              className={view === key ? "is-active" : undefined}
              aria-pressed={view === key}
              onClick={() => {
                setPicked(true);
                show(key);
              }}
            >
              {g.label} <span>{g.items.length}</span>
              {running && view === key && <i className="lg-timer" style={{ animationDuration: `${DWELL}ms` }} />}
            </button>
          ))}
        </div>
        {motion && (
          <button
            className="lg-auto"
            role="switch"
            aria-checked={auto}
            onClick={() => {
              setPicked(false);
              setWanted(!auto);
            }}
          >
            <i aria-hidden="true" />
            Auto-switch {auto ? (held ? "paused" : "on") : "off"}
          </button>
        )}
      </div>
      <div key={view} className={`lg-view${leaving ? " is-leaving" : ""}`} {...hold}>
        <CaseList group={view} anchors={GROUPS[view].anchors} />
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index={3} title="Tools I work with">
      <dl className="lg-skills lg-indent">
        {SKILLS.map((g) => (
          <div key={g.category}>
            <dt>{g.category}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The Clipboard API needs a secure context; fall back to a temporary selection.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

const COPY_HINT = { idle: "Click to copy", copied: "Copied ✓", failed: "Couldn't copy, select it instead" };

// The address itself copies on click; opening a mail app is a separate button.
function EmailCopy() {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <button
      type="button"
      className={`lg-contact-email${status === "copied" ? " is-copied" : ""}`}
      onClick={async () => setStatus((await copyText(PROFILE.email)) ? "copied" : "failed")}
    >
      <span className="lg-contact-email-text">{PROFILE.email}</span>
      <span className="lg-copy-hint" aria-live="polite">
        {COPY_HINT[status]}
      </span>
    </button>
  );
}

function Contact() {
  return (
    <Section id="contact" index={4} title="Let's talk">
      <div className="lg-indent">
        <p className="lg-contact-blurb">{CONTACT_BLURB}</p>
        <EmailCopy />
        <div className="lg-actions">
          <a className="lg-btn lg-btn-primary" href={`mailto:${PROFILE.email}`}>
            Open in email app ↗
          </a>
          <a className="lg-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="lg-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </Section>
  );
}

// The nav reads --lg-ground so its translucent bar matches the animated background.
const setGround = (hex) => document.documentElement.style.setProperty("--lg-ground", hex);

export default function Ledger() {
  const [theme, setTheme] = usePersistentState("lg-theme", systemTheme);
  const [motion, setMotion] = usePersistentState("lg-motion", !REDUCED_MOTION);
  const palettes = theme === "dark" ? DARK_PALETTES : LIGHT_PALETTES;
  useBodyBackground(palettes[0].bg);
  useEffect(() => {
    setGround(palettes[0].bg);
  }, [palettes, motion]);

  return (
    <MotionContext.Provider value={motion}>
    <div className="lg" data-theme={theme}>
      {motion && <WaveField palettes={palettes} additive={theme === "dark"} onGround={setGround} />}
      <Nav theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
      <main>
        <Hero />
        <About motion={motion} />
        <Research />
        <Projects motion={motion} />
        <Skills />
        <Contact />
      </main>
      <footer className="lg-footer">
        <div className="lg-container">
          <span>© {new Date().getFullYear()} Cadence Anderson</span>
          <span className="lg-footer-links">
            <a href="/v1/">Past version (Feb 2026)</a>
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </footer>
    </div>
    </MotionContext.Provider>
  );
}
