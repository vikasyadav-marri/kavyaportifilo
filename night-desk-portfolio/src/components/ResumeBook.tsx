import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { about, activities, bookCovers, caseStudies, copy, experience, journey, metrics, moreRepos, profile, projects, site, skills } from "../data";
import { githubHandle, linkedinHandle } from "../derived";
import { sig } from "../signature";

type Face = { key: string; node: ReactNode; cover?: boolean };

function Page({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="pg">
      <div className="pg__head">
        <span>{title}</span>
        <span>{String(n).padStart(2, "0")}</span>
      </div>
      <div className="pg__body">{children}</div>
    </div>
  );
}

function useFaces(): Face[] {
  return useMemo(
    () => [
      {
        key: "cover",
        cover: true,
        node: (
          <div className="cover">
            <span className="cover__eyebrow">RÃ©sumÃ© Â· {copy.year}</span>
            <img src={sig.gold} alt="" className="cover__sig sig-write" />
            <h3>{profile.name}</h3>
            <p>{profile.role}</p>
            <span className="cover__foot">{profile.stack.join(" Â· ")}</span>
            <span className="cover__hint">Click or swipe to open â†’</span>
          </div>
        ),
      },
      {
        key: "about",
        node: (
          <Page n={1} title="About me">
            <div className="pg__about">
              <div className="pg__photo">
                <img src="/images/profile-placeholder.svg" alt={profile.name} />
              </div>
              <div>
                <h4>Hi, I'm {profile.first}.</h4>
                <p className="pg__muted">{copy.status}</p>
              </div>
            </div>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Page>
        ),
      },
      {
        key: "project",
        node: (
          <Page n={2} title="Selected work">
            {projects.map((project) => (
              <div key={project.title}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <p className="pg__muted">{project.stack.join(" Â· ")}</p>
                <a className="btn btn--sm" href={project.repo} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>View source on GitHub â†—</a>
              </div>
            ))}
          </Page>
        ),
      },
      {
        key: "exp",
        node: (
          <Page n={2} title="Education">
            {experience.slice(0, 1).map((e) => (
              <div key={e.company}>
                <h4>{e.role}</h4>
                <p className="pg__muted">
                  {e.company} Â· {e.place} Â· {e.period}
                </p>
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Page>
        ),
      },
      {
        key: "impact",
        node: (
          <Page n={3} title="Impact">
            <div className="pg__metrics">
              {metrics.map((m) => (
                <div key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <ul className="pg__cases">
              {caseStudies.map((c) => (
                <li key={c.id}>
                  <b>{c.tag}</b> {c.summary}
                </li>
              ))}
            </ul>
          </Page>
        ),
      },
      {
        key: "skills",
        node: (
          <Page n={4} title="Skills">
            {skills.map((g) => (
              <div className="pg__skill" key={g.group}>
                <h5>{g.group}</h5>
                <p>{g.items.join(" Â· ")}</p>
              </div>
            ))}
          </Page>
        ),
      },
      {
        key: "edu",
        node: (
          <Page n={5} title="Education & awards">
            {activities.map((activity) => (
              <div className="pg__edu" key={activity.title}>
                <h4>{activity.title}</h4>
                <p>{activity.detail}</p>
              </div>
            ))}
          </Page>
        ),
      },
      {
        key: "contact",
        node: (
          <Page n={6} title="Contact">
            <h4>Let's build something.</h4>
            <ul className="pg__contact">
              <li><span>Phone</span>{profile.phone}</li>
              {profile.links.email && <li><span>Email</span>{profile.links.email}</li>}
              <li><span>LinkedIn</span>{linkedinHandle}</li>
              {profile.links.github && <li><span>GitHub</span>{githubHandle}</li>}
              {profile.location && <li><span>Based in</span>{profile.location}</li>}
            </ul>
            <a className="btn btn--sm pg__dl" href={profile.links.resume} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>
              Download Kavya?s resume â†“
            </a>
          </Page>
        ),
      },
      {
        key: "back",
        cover: true,
        node: (
          <div className="cover cover--back">
            <img src={sig.gold} alt="" className="cover__sig sig-write" />
            <span className="cover__foot">{site.url.replace(/^https?:\/\//, "")}</span>
          </div>
        ),
      },
    ],
    []
  );
}

function Cover({ eyebrow, title, sub, back, color }: { eyebrow: string; title: string; sub?: string; back?: boolean; color?: string }) {
  const bg = color
    ? { background: `radial-gradient(120% 80% at ${back ? "70%" : "30%"} 15%, color-mix(in srgb, ${color} 86%, white), color-mix(in srgb, ${color} 55%, black) 75%)` }
    : undefined;
  return (
    <div className={`cover ${back ? "cover--back" : ""}`} style={bg}>
      <span className="cover__eyebrow">{eyebrow}</span>
      <img src={sig.gold} alt="" className="cover__sig sig-write" />
      {!back && <h3>{title}</h3>}
      {sub && <p>{sub}</p>}
      {back ? <span className="cover__foot">{site.url.replace(/^https?:\/\//, "")}</span> : <span className="cover__hint">Click or swipe to open â†’</span>}
    </div>
  );
}

/** The six books on the 3D desk, one per section. */
function useSectionFaces(base: Face[]): Record<string, Face[]> {
  return useMemo(() => {
    const pick = (k: string) => base.find((f) => f.key === k)!;
    // covers come from the same data as the 3D books on the desk, so they match
    const cover = (key: string): Face => {
      const c = bookCovers[key];
      return { key: "cover-" + key, cover: true, node: <Cover eyebrow="Chapter" title={c.title} sub={c.sub} color={c.color} /> };
    };
    const backOf = (key: string): Face => ({
      key: "back-" + key,
      cover: true,
      node: <Cover eyebrow={profile.name} title="" back color={bookCovers[key].color} />,
    });
    const books: Record<string, Face[]> = {
      about: [
        cover("about"),
        pick("about"),
        {
          key: "values",
          node: (
            <Page n={2} title="Online profiles">
              <h4>Explore my profiles</h4>
              <ul>
                {about.values.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </Page>
          ),
        },
        backOf("about"),
      ],
      work: [
        cover("work"),
        ...projects.map((project, i) => ({
          key: "work-" + project.title,
          node: (
            <Page n={i + 1} title={project.tag}>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <p className="pg__muted">{project.stack.join(" Â· ")}</p>
              <a className="btn btn--sm" href={project.repo} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>View source on GitHub â†—</a>
            </Page>
          ),
        })),
        backOf("work"),
      ],
      projects: [
        cover("projects"),
        ...projects.map((p, i) => ({
          key: "proj-" + p.title,
          node: (
            <Page n={i + 1} title={p.tag}>
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <p className="pg__muted">{p.stack.join(" Â· ")}</p>
              <a className="btn btn--sm pg__dl" href={p.repo} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>
                Source on GitHub â†—
              </a>
            </Page>
          ),
        })),
        {
          key: "proj-more",
          node: (
            <Page n={projects.length + 1} title="More on GitHub">
              <h4>{copy.projects.moreTitle}</h4>
              <ul>
                {moreRepos.map((r) => (
                  <li key={r.name}>
                    <b>{r.name}</b>: {r.note}
                  </li>
                ))}
              </ul>
            </Page>
          ),
        },
        backOf("projects"),
      ],
      journey: [
        cover("journey"),
        {
          key: "journey-0",
          node: (
            <Page n={1} title="Journey">
              <ul className="pg__journey">
                {journey.map((j) => (
                  <li key={j.year + j.title}>
                    <span>{j.year}</span>
                    <div><b>{j.title}</b><em>{j.place}</em><p>{j.text}</p></div>
                  </li>
                ))}
              </ul>
            </Page>
          ),
        },
        backOf("journey"),
      ],
      skills: [cover("skills"), pick("skills"), pick("contact"), backOf("skills")],
      contact: [cover("contact"), pick("contact"), backOf("contact")],
    };
    return books;
  }, [base]);
}

export default function ResumeBook({ open, onClose, bookId = "resume" }: { open: boolean; onClose: () => void; bookId?: string }) {
  const resumeFaces = useFaces();
  const sections = useSectionFaces(resumeFaces);
  const faces = bookId === "resume"
    ? ["cover", "about", "exp", "project", "skills", "edu", "contact", "back"].map((key) => resumeFaces.find((face) => face.key === key)!)
    : sections[bookId] ?? resumeFaces;
  const [single, setSingle] = useState(() => window.matchMedia("(max-width: 760px)").matches);
  const [current, setCurrent] = useState(0); // number of sheets flipped
  const closeBtn = useRef<HTMLButtonElement>(null);
  const swipe = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setSingle(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // pair faces into sheets (two-page spread) or one face per sheet on phones
  const sheets = useMemo(() => {
    if (single) return faces.map((f) => ({ front: f, back: null as Face | null }));
    // the back cover must sit on the BACK of the last sheet, like a real book.
    // With an odd number of faces, add an endpaper just before it.
    let list = faces;
    if (faces.length % 2 === 1) {
      const endpaper: Face = {
        key: "endpaper",
        node: (
          <div className="pg pg--endpaper">
            <img src={sig.ink} alt="" />
            <span>Thanks for reading</span>
          </div>
        ),
      };
      list = [...faces.slice(0, -1), endpaper, faces[faces.length - 1]];
    }
    const out: { front: Face; back: Face | null }[] = [];
    for (let i = 0; i < list.length; i += 2) out.push({ front: list[i], back: list[i + 1] ?? null });
    return out;
  }, [faces, single]);

  const total = sheets.length;
  const next = useCallback(() => setCurrent((c) => Math.min(total - (single ? 1 : 0), c + 1)), [total, single]);
  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);

  // closing: shut the cover, shrink away, then tell the page (the 3D book flies home after this)
  const [closing, setClosing] = useState(false);
  const [shutting, setShutting] = useState(false);
  const closingRef = useRef(false);
  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    // first the pages and cover swing shut (quickly), then the closed book shrinks back to the desk
    const wasOpen = currentRef.current > 0;
    setShutting(true);
    setCurrent(0);
    const shut = wasOpen ? 520 : 0;
    setTimeout(() => setClosing(true), shut);
    setTimeout(() => {
      closingRef.current = false;
      setClosing(false);
      setShutting(false);
      onClose();
    }, shut + 380);
  }, [onClose]);
  const currentRef = useRef(current);
  currentRef.current = current;

  // open: the closed book rises in, then its cover swings open
  useEffect(() => {
    if (!open) return;
    setCurrent(0);
    closeBtn.current?.focus({ preventScroll: true });
    const t = setTimeout(() => setCurrent(1), 750);
    document.documentElement.classList.add("no-scroll");
    return () => {
      clearTimeout(t);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [open, bookId]);

  // the sheet that is turning right now stays on top for the whole turn, so you see it sweep across
  const [turning, setTurning] = useState<{ i: number; dir: 1 | -1 } | null>(null);
  const prevCurrent = useRef(current);
  useEffect(() => {
    const before = prevCurrent.current;
    prevCurrent.current = current;
    if (before === current) return;
    const dir = current > before ? 1 : -1;
    setTurning({ i: dir === 1 ? before : current, dir });
    const t = setTimeout(() => setTurning(null), 1050);
    return () => clearTimeout(t);
  }, [current]);

  const keys = useRef({ close, next, prev });
  keys.current = { close, next, prev };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") keys.current.close();
      if (e.key === "ArrowRight") keys.current.next();
      if (e.key === "ArrowLeft") keys.current.prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const closed = current === 0;
  const finished = !single && current === total;
  const shift = single ? "0%" : closed ? "-25%" : finished ? "25%" : "0%";

  return (
    <div className={`book-modal ${closing ? "book-modal--closing" : ""}`} role="dialog" aria-modal="true" aria-label="Book" onClick={close}>
      <div className="book-stage" onClick={(e) => e.stopPropagation()}>
        <div
          className={`book ${single ? "book--single" : ""} ${shutting ? "book--shutting" : ""} ${finished ? "book--end" : ""}`}
          style={{ transform: `translateX(${shift})` }}
          onPointerDown={(e) => (swipe.current = e.clientX)}
          onPointerUp={(e) => {
            if (swipe.current === null) return;
            const dx = e.clientX - swipe.current;
            swipe.current = null;
            if (dx < -40) next();
            else if (dx > 40) prev();
            else {
              const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
              if (single || e.clientX > r.left + r.width / 2) next();
              else prev();
            }
          }}
        >
          {sheets.map((s, i) => {
            const flipped = i < current;
            const isTurning = !shutting && turning?.i === i;
            const z = isTurning ? 200 : flipped ? i + 1 : total - i + 1;
            return (
              <div
                key={s.front.key}
                className={`sheet ${flipped ? "sheet--flipped" : ""} ${isTurning ? `sheet--turning sheet--turning-${turning!.dir === 1 ? "fwd" : "back"}` : ""}`}
                style={{ zIndex: z }}
              >
                <div className={`face face--front ${s.front.cover ? "face--cover" : ""}`}>{s.front.node}</div>
                <div className={`face face--back ${s.back?.cover ? "face--cover" : ""}`}>
                  {s.back ? s.back.node : <div className="pg pg--blank" />}
                </div>
              </div>
            );
          })}
        </div>
        <div className="book-ui">
          <button className="btn btn--ghost btn--sm" onClick={prev} disabled={current === 0} aria-label="Previous page">â†</button>
          <span>
            {closed ? "Cover" : single ? `Page ${current} of ${total - 1}` : finished ? "Back cover" : `Pages ${current * 2 - 1}â€“${current * 2}`}
          </span>
          <button className="btn btn--ghost btn--sm" onClick={next} disabled={current >= total - (single ? 1 : 0)} aria-label="Next page">â†’</button>
          <a className="btn btn--sm" href={profile.links.resume} target="_blank" rel="noopener">Editable template PDF â†“</a>
          <button ref={closeBtn} className="btn btn--ghost btn--sm" onClick={close} aria-label="Close the book">Close âœ•</button>
        </div>
      </div>
    </div>
  );
}

