import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { activities, copy, education, profile, projects, skills } from "./data";
import { githubHandle, linkedinHandle, resumeFile } from "./derived";
import { sig } from "./signature";
import ContactDesk from "./components/ContactDesk";
import PullCord from "./components/PullCord";
import Roadmap from "./components/Roadmap";
import ResumeBook from "./components/ResumeBook";
import DeskScene, { LoadingVeil } from "./scene/DeskScene";

gsap.registerPlugin(ScrollTrigger);

function useClock(tz: string) {
  const fmt = () => new Date().toLocaleTimeString("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  });
  return t;
}

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

const NAV = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const progress = useRef(0);
  const lockAt = useRef<number | null>(null); // scroll lock point while the computer is off
  const heroRef = useRef<HTMLElement>(null);
  const [sceneOn, setSceneOn] = useState(true);
  const [active, setActive] = useState("home");
  const [lampOn, setLampOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [bookId, setBookId] = useState("resume");
  const [pulled, setPulled] = useState<string | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [nearScreen, setNearScreen] = useState(false);
  const tipRef = useRef<HTMLDivElement>(null);
  const compact = useMedia("(max-width: 820px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const time = useClock(profile.timezone);
  const lenisRef = useRef<Lenis | null>(null);

  // "Open my résumé": go to the desk, zoom into the monitor and show the real PDF on its screen
  const [resumeScreen, setResumeScreen] = useState(false);
  const openResumeScreen = useCallback(() => {
    setMenuOpen(false);
    setGameActive(false);
    setLampOn(true);
    if (window.scrollY > 10) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    setTimeout(() => setResumeScreen(true), 60);
  }, []);
  const closeResumeScreen = useCallback(() => setResumeScreen(false), []);

  const openBook = useCallback(() => {
    setMenuOpen(false);
    setBookId("resume");
    setBookOpen(true);
  }, []);
  const closeBook = useCallback(() => {
    setBookOpen(false);
    setPulled(null); // the 3D book slides back to where it was
  }, []);
  // a 3D book: pull it out toward the camera first, then open it
  const pullBook = useCallback((section: string) => {
    setGameActive(false);
    setHoverLabel(null);
    setPulled(section);
    setBookId(section);
    setTimeout(() => setBookOpen(true), 980); // open the reader just as the 3D book arrives
  }, []);
  const powerOn = useCallback(() => {
    setLampOn(true);
    setMenuOpen(false);
  }, []);
  const toggleLamp = useCallback(() => {
    setLampOn((v) => !v);
    setGameActive(false);
    setHoverLabel(null);
  }, []);
  // when the computer goes off, remember where to stop scrolling (never pull the reader backwards)
  useEffect(() => {
    lockAt.current = lampOn ? null : Math.max(0.3, progress.current);
  }, [lampOn]);

  const pullCord = () => {
    setMenuOpen((m) => !m);
    setLampOn(menuOpen); // opening the menu switches the lamp off, closing switches it back on
    if (!menuOpen) setGameActive(false);
  };

  useEffect(() => setHoverLabel(null), [gameActive, bookOpen]);

  useEffect(() => {
    if (bookOpen || menuOpen || gameActive || resumeScreen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [bookOpen, menuOpen, gameActive, resumeScreen]);

  // hover label follows the pointer over the 3D scene
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (tipRef.current) tipRef.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // smooth scroll + every scroll-driven animation on the page
  useEffect(() => {
    const lenis = reduced ? null : new Lenis({ lerp: 0.085 });
    lenisRef.current = lenis;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // hero camera
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          document.documentElement.style.setProperty("--hero-p", self.progress.toFixed(3));
          // computer off: you can't scroll past the desk until you turn it on
          const lock = lockAt.current;
          if (lock !== null && self.progress > lock + 0.002) {
            const y = self.start + lock * (self.end - self.start);
            if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true });
            else window.scrollTo(0, y);
          }
          const near = (self.progress > 0.3 && self.progress < 0.97) || (lock !== null && self.progress >= lock - 0.01);
          setNearScreen((v) => (v === near ? v : near));
        },
        onToggle: (self) => setSceneOn(self.isActive || self.progress < 1),
      });
      if (reduced) return;

      // headings: words light up with the scroll
      gsap.utils.toArray<HTMLElement>(".split").forEach((h) => {
        gsap.fromTo(
          h.querySelectorAll(".split__w"),
          { opacity: 0.12, y: 18, rotateX: -40 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.08, ease: "none", scrollTrigger: { trigger: h, start: "top 88%", end: "top 40%", scrub: 0.6 } }
        );
      });
      gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 62%", scrub: 0.6 } });
      });

      gsap.fromTo(".featured-project", { opacity: 0, y: 18 }, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: "#projects", start: "top 82%", once: true },
      });

      // contact desk: items drop onto the desk as you arrive
      gsap.utils.toArray<HTMLElement>(".desk-item").forEach((it, i) => {
        gsap.from(it, {
          y: -260 - i * 40, rotation: (i % 2 ? 1 : -1) * (20 + i * 6), opacity: 0, ease: "none",
          scrollTrigger: { trigger: ".desk-surface", start: "top 95%", end: "top 35%", scrub: 0.8 },
        });
      });
      gsap.fromTo(".desk-surface", { rotateX: 35, y: 80 }, { rotateX: 0, y: 0, ease: "none", scrollTrigger: { trigger: ".desk-surface", start: "top 100%", end: "top 40%", scrub: 0.8 } });
    });

    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    sections.forEach((s) => io.observe(s));
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      ctx.revert();
      io.disconnect();
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [reduced, compact]);

  const go = (id: string) => {
    setMenuOpen(false);
    setLampOn(true);
    const el = document.getElementById(id);
    if (!el) return;
    setTimeout(() => {
      if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 1.6 });
      else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }, 50);
  };

  return (
    <div className={`${lampOn ? "" : "lights-off"} ${gameActive || resumeScreen ? "is-gaming" : ""}`}>
      <LoadingVeil />
      <div ref={tipRef} className={`scene-tip ${hoverLabel && !bookOpen ? "scene-tip--on" : ""}`} aria-hidden="true">
        {hoverLabel}
      </div>
      <header className="topbar">
        <button className="brand" onClick={() => go("home")} aria-label="Back to top">
          <img src={sig.white} alt={profile.name} className="sig-write" />
        </button>
        <button className="btn btn--ghost btn--sm" onClick={openResumeScreen}>
          Résumé
        </button>
      </header>

      <PullCord on={lampOn && !menuOpen} onPull={pullCord} />

      <div className={`menu ${menuOpen ? "menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu__board">
          <span className="eyebrow">Lights off · menu</span>
          <ol>
            {NAV.map((n, i) => (
              <li key={n.id}>
                <button tabIndex={menuOpen ? 0 : -1} onClick={() => go(n.id)}>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {n.label}
                </button>
              </li>
            ))}
            <li>
              <button tabIndex={menuOpen ? 0 : -1} onClick={openResumeScreen}>
                <em>06</em>Résumé
              </button>
            </li>
          </ol>
          <p className="menu__foot">Pull the cord again to switch the lamp back on.</p>
        </div>
      </div>

      <main>
        <section id="home" className="hero" ref={heroRef}>
          <div className="hero__sticky">
            <Suspense fallback={null}>
              <DeskScene
                progress={progress}
                running={sceneOn && !bookOpen}
                compact={compact}
                lampOn={lampOn}
                onLampClick={toggleLamp}
                onPowerOn={powerOn}
                pulledSection={pulled}
                onBookClick={pullBook}
                gameActive={gameActive}
                onGameChange={setGameActive}
                resumeActive={resumeScreen && !compact}
                onResumeClose={closeResumeScreen}
                onHover={setHoverLabel}
              />
            </Suspense>
            {!lampOn && nearScreen && !gameActive && (
              <div className="power-prompt" role="status">
                <span className="power-prompt__icon" aria-hidden="true">⏻</span>
                <p>The computer is switched off.</p>
                <span>Turn it on to keep scrolling.</span>
                <button className="btn" onClick={powerOn}>Turn on the computer</button>
              </div>
            )}
            {resumeScreen && !compact && (
              <div className="game-bar resume-bar">
              <span>Editable resume template · scroll to read</span>
                <a className="btn btn--sm" href={profile.links.resume} download={resumeFile}>
                  Download PDF ↓
                </a>
                <button className="btn btn--ghost btn--sm" onClick={closeResumeScreen}>Close ✕</button>
              </div>
            )}
            {gameActive && (
              <div className="game-bar">
                <span>Debug Run · ← → run · Space jump</span>
                <div className="pad" aria-label="Game controls">
                  {[
                    ["ArrowLeft", "◀", "Run left"],
                    ["ArrowRight", "▶", "Run right"],
                    ["Space", "⤒", "Jump"],
                  ].map(([code, glyph, label]) => {
                    const send = (type: "keydown" | "keyup") => window.dispatchEvent(new KeyboardEvent(type, { code, key: code === "Space" ? " " : code }));
                    return (
                      <button
                        key={code}
                        className="pad__btn"
                        aria-label={label}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          send("keydown");
                        }}
                        onPointerUp={() => send("keyup")}
                        onPointerLeave={() => send("keyup")}
                        onPointerCancel={() => send("keyup")}
                      >
                        {glyph}
                      </button>
                    );
                  })}
                </div>
                <button className="btn btn--sm" onClick={() => setGameActive(false)}>Exit ✕</button>
              </div>
            )}
            <div className="hero__copy">
              <p className="status">
                <span className="pulse" /> {copy.status} ? {profile.location} ? {time} {profile.timezoneLabel}
              </p>
              <h1>
                Hi, I'm {profile.first}.
                <span>{copy.headline}</span>
              </h1>
              <p className="hero__intro">{profile.intro}</p>
              <div className="hero__cta">
                <a className="btn" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub profile ?</a>
                <a className="btn btn--ghost" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ?</a>
              </div>
            </div>
            <p className="lamp-tip" aria-hidden="true">
              Click the lamp · click a book to read · drag the mug, plant or mouse · click the screen to play
            </p>
            <p className="scroll-hint" aria-hidden="true">Scroll to step into the screen</p>
            <div className="hero__fade" aria-hidden="true" />
          </div>
        </section>

        <section id="profiles" className="section profile-section">
          <div className="section__head">
            <span className="eyebrow">Connect</span>
            <h2>Find me online.</h2>
            <p className="fade-up">My public profiles are the best place to explore my work and professional background.</p>
          </div>
          <div className="profile-links">
            <a className="profile-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              <span className="eyebrow">Code and projects</span>
              <strong>GitHub <span aria-hidden="true">↗</span></strong>
              <span>{githubHandle}</span>
            </a>
            <a className="profile-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="eyebrow">Professional profile</span>
              <strong>LinkedIn <span aria-hidden="true">↗</span></strong>
              <span>{linkedinHandle}</span>
            </a>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section__head">
            <span className="eyebrow">Projects</span>
            <h2>Selected work.</h2>
            <p>Student projects in web development and AI, plus a public front-end demo.</p>
          </div>
          <div className="featured-projects">
            {projects.map((project) => (
              <article className="featured-project" key={project.title}>
                <div>
                  <span className="eyebrow">{project.tag}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                {project.stack.length > 0 && <div className="chips">{project.stack.map((item) => <span className="chip" key={item}>{item}</span>)}</div>}
                {project.repo && <a className="btn btn--sm" href={project.repo} target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section details-section">
          <div className="section__head">
            <span className="eyebrow">Education</span>
            <h2>{education.role}</h2>
            <p>{education.company} · {education.period}</p>
          </div>
          <article className="detail-card">
            <strong>CGPA: 7.7/10</strong>
            <p>{education.points[1].replace("Coursework: ", "Relevant coursework: ")}</p>
          </article>
        </section>

        <Roadmap compact={compact} reduced={reduced} />

        <section id="skills" className="section details-section">
          <div className="section__head">
            <span className="eyebrow">Technical skills</span>
            <h2>My toolbox.</h2>
          </div>
          <div className="skill-groups">
            {skills.map((group) => (
              <article className="detail-card" key={group.group}>
                <h3>{group.group}</h3>
                <div className="chips">{group.items.map((item) => <span className="chip" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="activities">
            <h3>Workshops & activities</h3>
            {activities.map((activity) => (
              <article key={activity.title}>
                <strong>{activity.title}</strong>
                <p>{activity.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact__copy">
            <span className="eyebrow">About & contact</span>
            <h2 className="fade-up">
              Let's <em>talk</em>.
            </h2>
            <p className="fade-up">
              {copy.contactIntro}
            </p>
            <ul className="contact__list fade-up">
              <li><span>Phone</span><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
              {profile.links.email && <li><span>Email</span><a href={`mailto:${profile.links.email}`}>{profile.links.email}</a></li>}
              <li><span>LinkedIn</span><a href={profile.links.linkedin} target="_blank" rel="noopener">{linkedinHandle}</a></li>
              <li><span>GitHub</span><a href={profile.links.github} target="_blank" rel="noopener">{githubHandle}</a></li>
            </ul>
          </div>
          <div className="desk-wrap">
            <ContactDesk onOpenResume={openBook} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {copy.year} {profile.name}</span>
        <span>Desk modelled in Blender, rendered with Three.js.</span>
      </footer>

      <nav className="dock" aria-label="Sections">
        {NAV.map((n) => (
          <button key={n.id} className={active === n.id ? "is-active" : ""} aria-current={active === n.id ? "true" : undefined} onClick={() => go(n.id)}>
            {n.label}
          </button>
        ))}
        <span className="dock__time" aria-label={`Local time ${time}`}>
          <span className="pulse" /> {time}
        </span>
      </nav>

      {resumeScreen && compact && (
        // phones: the monitor is too small to read, so the résumé opens full screen
        <div className="resume-sheet" role="dialog" aria-modal="true" aria-label="Résumé">
          <div className="resume-sheet__top">
            <span>{resumeFile}</span>
            <button className="btn btn--ghost btn--sm" onClick={closeResumeScreen}>Close ✕</button>
          </div>
          <div className="resume-sheet__page">
            <iframe src={profile.links.resume} title="Kavya Pogaku resume" />
          </div>
          <a className="btn resume-sheet__dl" href={profile.links.resume} download={resumeFile}>
            Download PDF ↓
          </a>
        </div>
      )}

      <ResumeBook open={bookOpen} onClose={closeBook} bookId={bookId} />
    </div>
  );
}
