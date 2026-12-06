import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Copy, Check, Send, ArrowUp, Code2, BarChart3, MapPin
} from "lucide-react";
import "./styles.css";
import {
  profile, about, services, skillGroups, projects, focus,
  education, experience, certificates, achievements
} from "./data.js";

const base = import.meta.env.BASE_URL;
const asset = (p) => (p && !/^https?:/.test(p) ? base + p.replace(/^\//, "") : p);
const isPlaceholder = (v) => /YOUR_/.test(v);
const isMobile = () =>
  typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const emailHref = (to, { subject, body } = {}) => {
  const params = [];
  if (isMobile()) {
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    return `mailto:${to}${params.length ? `?${params.join("&")}` : ""}`;
  }
  params.push("view=cm", "fs=1", `to=${encodeURIComponent(to)}`);
  if (subject) params.push(`su=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `https://mail.google.com/mail/?${params.join("&")}`;
};

/* ---------- hooks ---------- */
function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let cur = "";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) cur = id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { active, scrolled };
}

function useResumeAvailable() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!profile.resume) return;
    fetch(asset(profile.resume), { method: "HEAD" })
      .then((r) => setOk(r.ok && (r.headers.get("content-type") || "").includes("pdf")))
      .catch(() => setOk(false));
  }, []);
  return ok;
}

/* ---------- hero panel: the "build / analyse" toggle ---------- */
const sample = [
  { m: "Jan", v: 42 }, { m: "Feb", v: 55 }, { m: "Mar", v: 48 },
  { m: "Apr", v: 71 }, { m: "May", v: 64 }, { m: "Jun", v: 88 },
];

function HeroPanel() {
  const [mode, setMode] = useState("build");
  return (
    <div className="panel">
      <div className="panel-tabs" role="tablist" aria-label="What I work on">
        <button role="tab" aria-selected={mode === "build"} className={mode === "build" ? "on" : ""} onClick={() => setMode("build")}>
          <Code2 size={15} /> Build
        </button>
        <button role="tab" aria-selected={mode === "analyse"} className={mode === "analyse" ? "on" : ""} onClick={() => setMode("analyse")}>
          <BarChart3 size={15} /> Analyse
        </button>
      </div>
      <div className="panel-body" role="tabpanel" key={mode}>
        {mode === "build" ? (
          <>
            <pre className="code" tabIndex={0}><code>
<span className="k">app</span>.get(<span className="s">"/api/loans/:id/risk"</span>, auth, <span className="k">async</span> (req, res) =&gt; {"{"}{"\n"}
{"  "}<span className="k">const</span> loan = <span className="k">await</span> Loan.findById(req.params.id);{"\n"}
{"  "}<span className="k">const</span> score = predictRisk(loan);{"\n"}
{"  "}res.json({"{"} id: loan.id, score {"}"});{"\n"}
{"}"});
            </code></pre>
            <p className="panel-note">Example API route, the kind of backend I'm learning to build.</p>
          </>
        ) : (
          <>
            <div className="chart" role="img" aria-label="Sample bar chart of monthly values rising from 42 to 88">
              {sample.map((d, i) => (
                <div className="bar" key={d.m} style={{ "--v": d.v, "--i": i }} title={`${d.m}: ${d.v}`}>
                  <span className="bar-val">{d.v}</span>
                  <i />
                  <span className="bar-label">{d.m}</span>
                </div>
              ))}
            </div>
            <p className="panel-note">Sample data, the kind of trend I turn into dashboards.</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- contact form ---------- */
function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const subject = f.get("subject") || "Hello from your portfolio";
    if (profile.formEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(profile.formEndpoint, { method: "POST", body: f, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error();
        form.reset();
        setStatus("sent");
      } catch { setStatus("error"); }
    } else {
      const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
      const href = emailHref(profile.email, { subject, body });
      if (isMobile()) {
        window.location.href = href;
      } else {
        window.open(href, "_blank", "noopener,noreferrer");
      }
      setStatus("compose");
    }
  };
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const el = document.createElement("textarea");
        el.value = profile.email;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>Subject<input name="subject" placeholder="Internship, project, or just hello" /></label>
      <label>Message<textarea name="message" required rows="5" /></label>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"} <Send size={16} />
        </button>
        <button type="button" className="btn btn-quiet" onClick={copy}>
          {copied ? <>Email copied <Check size={16} /></> : <>Copy email <Copy size={16} /></>}
        </button>
      </div>
      <p className="form-status" role="status" aria-live="polite">
        {status === "sent" && "Message sent. I'll reply by email."}
        {status === "error" && "The message didn't send. Email me directly instead."}
        {status === "compose" && "Email compose opened with your message ready. Press send there to finish."}
      </p>
    </form>
  );
}

/* ---------- project row ---------- */
function Project({ p }) {
  const initials = p.title.split(" ").slice(0, 2).map((w) => w[0]).join("");
  return (
    <article className="project">
      <div className="project-cover" aria-hidden={!p.image}>
        {p.image ? <img src={asset(p.image)} alt={`${p.title} screenshot`} loading="lazy" /> : <span>{initials}</span>}
      </div>
      <div className="project-main">
        <div className="project-meta">
          <span className={`badge ${p.status === "Planned" ? "badge-plan" : ""}`}>{p.status}</span>
          <span className="project-cat">{p.category}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <ul className="stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        {(p.github || p.demo) && (
          <div className="project-links">
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code <Github size={15} /></a>}
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- app ---------- */
function App() {
  const [menu, setMenu] = useState(false);
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  const hasResume = useResumeAvailable();

  const nav = [
    ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
    ...(experience.length ? [["experience", "Experience"]] : []),
    ["contact", "Contact"],
  ];
  const { active, scrolled } = useActiveSection(nav.map(([id]) => id));
  const close = () => setMenu(false);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap header-in">
          <a className="brand" href="#top" onClick={close}>{profile.name}</a>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`nav ${menu ? "open" : ""}`} aria-label="Main">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "current" : ""} onClick={close}>{label}</a>
            ))}
            {hasResume && <a className="btn btn-small" href={asset(profile.resume)} target="_blank" rel="noreferrer">Resume <Download size={14} /></a>}
          </nav>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="avail"><span className="dot" />{profile.availability}</p>
            <h1>{profile.headline}</h1>
            <p className="lead">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">See my projects</a>
              <a className="btn btn-quiet" href="#contact">Get in touch</a>
            </div>
            <p className="where"><MapPin size={14} /> {profile.location}</p>
          </div>
          <div className="hero-side">
            {profile.photo && <img className="photo" src={asset(profile.photo)} alt={profile.name} />}
            <HeroPanel />
          </div>
        </section>

        {/* ABOUT */}
        <section className="section wrap split" id="about">
          <h2>About me</h2>
          <div className="prose">
            {about.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </section>

        {/* WHAT I DO */}
        <section className="section wrap split">
          <h2>What I can build</h2>
          <dl className="plain-grid">
            {services.map((s) => (
              <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
            ))}
          </dl>
        </section>

        {/* SKILLS */}
        <section className="section wrap split" id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {skillGroups.map((g) => (
              <div className="skill-row" key={g.title}>
                <h3>{g.title}</h3>
                <ul>{g.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section wrap" id="projects">
          <div className="section-head">
            <h2>Projects</h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {categories.map((c) => (
                <button key={c} className={filter === c ? "chip on" : "chip"} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="projects">
            {shown.map((p) => <Project p={p} key={p.title} />)}
          </div>
        </section>

        {/* EXPERIENCE (hidden until you add some) */}
        {experience.length > 0 && (
          <section className="section wrap split" id="experience">
            <h2>Experience</h2>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role + e.org}>
                  <p className="tl-period">{e.period}</p>
                  <h3>{e.role}, {e.org}</h3>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* FOCUS + EDUCATION */}
        <section className="section wrap split">
          <h2>Right now</h2>
          <div>
            <ul className="focus">
              {focus.map((f) => (
                <li key={f.title}>
                  <div><h3>{f.title}</h3><p>{f.text}</p></div>
                  <span className="state">{f.state}</span>
                </li>
              ))}
            </ul>
            <div className="edu">
              {education.map((e) => (
                <div key={e.school}>
                  <h3>{e.school}</h3>
                  <p className="edu-degree">{e.degree}{e.years ? `, ${e.years}` : ""}</p>
                  <p>{e.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES / ACHIEVEMENTS (hidden until you add some) */}
        {(certificates.length > 0 || achievements.length > 0) && (
          <section className="section wrap split">
            <h2>Certificates and achievements</h2>
            <ul className="honours">
              {certificates.map((c) => (
                <li key={c.title}>
                  {c.link ? <a href={c.link} target="_blank" rel="noreferrer">{c.title} <ArrowUpRight size={14} /></a> : <strong>{c.title}</strong>}
                  <span>{c.issuer}, {c.year}</span>
                </li>
              ))}
              {achievements.map((a) => (
                <li key={a.title}><strong>{a.title}</strong><span>{a.detail}</span></li>
              ))}
            </ul>
          </section>
        )}

        {/* CONTACT */}
        <section className="section wrap contact" id="contact">
          <div>
            <h2>Let's talk</h2>
            <p className="lead">I'm looking for internships and happy to chat about projects. I reply to every email.</p>
            <ul className="links">
              <li>
                <a
                  href={emailHref(profile.email)}
                  target={isMobile() ? undefined : "_blank"}
                  rel={isMobile() ? undefined : "noreferrer"}
                >
                  <Mail size={18} /> {isPlaceholder(profile.email) ? "Add your email" : profile.email}
                </a>
              </li>
              <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="to-top">Back to top <ArrowUp size={14} /></a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
