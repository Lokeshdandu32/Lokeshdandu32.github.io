import { useEffect, useState } from 'react';
import p from './profile.js';

const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ['about', 'About'],
    ['skills', 'Skills'],
    ['services', 'Services'],
    ['experience', 'Experience'],
    p.projects.length && ['projects', 'Projects'],
    ['contact', 'Contact'],
  ].filter(Boolean);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="logo">
          {p.initials}
          <span>.</span>
        </a>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
        <nav className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-text">
          {p.availableForFreelance && <span className="badge">● Available for freelance work</span>}
          <h1>
            Hi, I'm <span className="accent">{p.shortName}</span>
          </h1>
          <h2>{p.title}</h2>
          <p className="tagline">{p.tagline}</p>
          <div className="hero-actions">
            <a className="btn primary" href="#contact">
              Hire me
            </a>
            {p.resume ? (
              <a className="btn" href={asset(p.resume)} download>
                Download résumé
              </a>
            ) : (
              <a className="btn" href="#experience">
                View experience
              </a>
            )}
          </div>
          <p className="meta">
            📍 {p.location} &nbsp;·&nbsp; 🗣 {p.languages.join(', ')}
          </p>
        </div>
        <div className="avatar">
          {p.photo ? <img src={asset(p.photo)} alt={p.name} /> : <span>{p.initials}</span>}
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, kicker, children, alt }) {
  return (
    <section id={id} className={`section reveal ${alt ? 'alt' : ''}`}>
      <div className="container">
        <p className="kicker">{kicker}</p>
        <h3 className="section-title">{title}</h3>
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" kicker="About me" title="Who I am">
      <div className="about-grid">
        <div className="about-text">
          {p.bio.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <ul className="facts">
          <li>
            <strong>Full name</strong>
            {p.name}
          </li>
          <li>
            <strong>Role</strong>
            {p.title}
          </li>
          <li>
            <strong>Location</strong>
            {p.location}
          </li>
          <li>
            <strong>Languages</strong>
            {p.languages.join(', ')}
          </li>
          <li>
            <strong>Email</strong>
            <a href={`mailto:${p.contact.email}`}>{p.contact.email}</a>
          </li>
        </ul>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" kicker="Toolkit" title="Skills & technologies" alt>
      <div className="cards four">
        {p.skills.map((s) => (
          <div className="card" key={s.name}>
            <h4>{s.name}</h4>
            <p>{s.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" kicker="Freelance" title="What I can do for you">
      <div className="cards two">
        {p.services.map((s, i) => (
          <div className="card service" key={s.title}>
            <span className="num">0{i + 1}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  const edu = p.education.filter((e) => e.degree);
  return (
    <Section id="experience" kicker="Background" title="Experience & education" alt>
      <div className="timeline">
        {p.experience.map((e) => (
          <div className="tl-item" key={e.company}>
            <div className="tl-head">
              <h4>
                {e.role} · <span className="accent">{e.company}</span>
              </h4>
              <span className="pill">{e.period}</span>
            </div>
            {e.location && <p className="muted">{e.location}</p>}
            <ul>
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
        {edu.map((e) => (
          <div className="tl-item" key={e.degree}>
            <div className="tl-head">
              <h4>🎓 {e.degree}</h4>
              {e.period && <span className="pill">{e.period}</span>}
            </div>
            {e.school && <p className="muted">{e.school}</p>}
          </div>
        ))}
        {p.certifications.map((c) => (
          <div className="tl-item" key={c.name}>
            <div className="tl-head">
              <h4>
                🏅 {c.link ? <a href={c.link} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
              </h4>
              {c.year && <span className="pill">{c.year}</span>}
            </div>
            {c.issuer && <p className="muted">{c.issuer}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  if (!p.projects.length) return null;
  return (
    <Section id="projects" kicker="Work" title="Projects">
      <div className="cards two">
        {p.projects.map((pr) => (
          <div className="card" key={pr.name}>
            <h4>{pr.link ? <a href={pr.link} target="_blank" rel="noreferrer">{pr.name} ↗</a> : pr.name}</h4>
            <p>{pr.text}</p>
            <div className="tags">
              {pr.tech?.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const { email, linkedin, github } = p.contact;
  return (
    <section id="contact" className="section contact reveal">
      <div className="container center">
        <p className="kicker">Contact</p>
        <h3 className="section-title">Let's work together</h3>
        <p className="lead">
          Have a project in mind, or just want to connect? Drop me a message and I'll get back to you.
        </p>
        <a className="btn primary big" href={`mailto:${email}?subject=Freelance%20enquiry`}>
          ✉ {email}
        </a>
        <div className="socials">
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  // Fade sections in as they scroll into view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} {p.name} · Built with React
      </footer>
    </>
  );
}
