import { useEffect, useState } from 'react';
import p from './profile.js';

const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

// Whole years since careerStart, e.g. "5+"
const yearsOfExperience = () => {
  if (!p.careerStart) return '';
  const start = new Date(p.careerStart);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (now < new Date(now.getFullYear(), start.getMonth(), start.getDate())) years -= 1;
  return years > 0 ? `${years}+` : '';
};
const years = yearsOfExperience();

const whatsappLink = (text) =>
  p.contact.phone ? `https://wa.me/${p.contact.phone}?text=${encodeURIComponent(text)}` : '';

// Opens a Gmail compose window in the browser instead of the default mail app (e.g. Outlook).
const gmailLink = (subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.contact.email)}` +
  (subject ? `&su=${encodeURIComponent(subject)}` : '') +
  (body ? `&body=${encodeURIComponent(body)}` : '');

const EmailLink = ({ subject = 'Freelance enquiry', children }) => (
  <a href={gmailLink(subject)} target="_blank" rel="noreferrer">
    {children ?? p.contact.email}
  </a>
);

const Icon = ({ children }) => <span aria-hidden="true">{children}</span>;

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const links = [
    ['about', 'About'],
    ['skills', 'Skills'],
    ['services', 'Services'],
    p.freelance && ['process', 'Process'],
    ['experience', 'Experience'],
    p.projects.length && ['projects', 'Projects'],
    ['contact', 'Contact'],
  ].filter(Boolean);

  // Highlight the section currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="logo" aria-label={`${p.shortName}, back to top`}>
          {p.initials}
          <span>.</span>
        </a>
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const wa = whatsappLink(`Hi ${p.shortName}, I found your website and would like to discuss a project.`);
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-text">
          {p.availableForFreelance && (
            <span className="badge">
              <Icon>● </Icon>Available for freelance work
            </span>
          )}
          <h1>
            Hi, I'm <span className="accent">{p.shortName}</span>
          </h1>
          <h2>
            {p.title}
            {years && ` · ${years} years experience`}
          </h2>
          <p className="tagline">{p.tagline}</p>
          <div className="hero-actions">
            <a className="btn primary" href="#contact">
              Hire me
            </a>
            {wa && (
              <a className="btn whatsapp" href={wa} target="_blank" rel="noreferrer">
                WhatsApp me
              </a>
            )}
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
            <Icon>📍</Icon> {p.location} &nbsp;·&nbsp; <Icon>🕒</Icon> {p.timezone} &nbsp;·&nbsp;{' '}
            <Icon>🗣</Icon> {p.languages.join(', ')}
          </p>
        </div>
        <div className="avatar">
          {p.photo ? <img src={asset(p.photo)} alt={p.name} /> : <span aria-hidden="true">{p.initials}</span>}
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
  const { phoneDisplay, phone } = p.contact;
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
          {years && (
            <li>
              <strong>Experience</strong>
              {years} years (since {new Date(p.careerStart).getFullYear()})
            </li>
          )}
          <li>
            <strong>Location</strong>
            {p.location} · {p.timezone}
          </li>
          <li>
            <strong>Languages</strong>
            {p.languages.join(', ')}
          </li>
          <li>
            <strong>Email</strong>
            <EmailLink />
          </li>
          {phone && (
            <li>
              <strong>Phone / WhatsApp</strong>
              <a href={`tel:+${phone}`}>{phoneDisplay}</a>
            </li>
          )}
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
          <div className="card" key={s.group}>
            <h4>{s.group}</h4>
            <div className="tags">
              {s.items.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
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

function Process() {
  const f = p.freelance;
  if (!f) return null;
  return (
    <Section id="process" kicker="Working with me" title="How a project works" alt>
      <div className="highlights">
        {f.highlights.map((h) => (
          <div key={h.label}>
            <strong>{h.value}</strong>
            <span>{h.label}</span>
          </div>
        ))}
      </div>
      <ol className="steps">
        {f.process.map((s, i) => (
          <li key={s.title}>
            <span className="step-num">{i + 1}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      {f.faq?.length > 0 && (
        <div className="faq">
          <h4 className="faq-title">Frequently asked questions</h4>
          {f.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      )}
    </Section>
  );
}

function Experience() {
  const edu = p.education.filter((e) => e.degree);
  return (
    <Section id="experience" kicker="Background" title="Experience & education">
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
              <h4>
                <Icon>🎓</Icon> {e.degree}
              </h4>
              {e.period && <span className="pill">{e.period}</span>}
            </div>
            {e.school && <p className="muted">{e.school}</p>}
          </div>
        ))}
        {p.certifications.map((c) => (
          <div className="tl-item" key={c.name}>
            <div className="tl-head">
              <h4>
                <Icon>🏅</Icon>{' '}
                {c.link ? (
                  <a href={c.link} target="_blank" rel="noreferrer">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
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
    <Section id="projects" kicker="Work" title="Projects" alt>
      <div className="cards two">
        {p.projects.map((pr) => (
          <div className="card" key={pr.name}>
            <h4>{pr.name}</h4>
            <p>{pr.text}</p>
            <div className="tags">
              {pr.tech?.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {(pr.link || pr.code) && (
              <div className="card-links">
                {pr.link && (
                  <a href={pr.link} target="_blank" rel="noreferrer">
                    Live site ↗
                  </a>
                )}
                {pr.code && (
                  <a href={pr.code} target="_blank" rel="noreferrer">
                    Source code ↗
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function ContactForm() {
  const { web3formsKey } = p.contact;
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  // Sends the message straight to your inbox; the visitor never leaves the page.
  // Uses Web3Forms when a key is set, otherwise FormSubmit (no sign-up: the very first
  // message triggers a one-time "Activate form" email to p.contact.email).
  const send = async (data) => {
    const subject = `Freelance enquiry from ${data.name}`;
    const request = web3formsKey
      ? {
          url: 'https://api.web3forms.com/submit',
          body: { access_key: web3formsKey, subject, from_name: 'Portfolio website', ...data },
        }
      : {
          url: `https://formsubmit.co/ajax/${p.contact.email}`,
          body: { _subject: subject, _template: 'table', _captcha: 'false', ...data },
        };

    // Give up after 15s so the button never stays on "Sending…" forever.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(request.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(request.body),
        signal: controller.signal,
      });
      const json = await res.json();
      // Web3Forms returns success: true, FormSubmit returns success: "true".
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message);
    } finally {
      clearTimeout(timer);
    }
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const { botcheck, ...data } = Object.fromEntries(new FormData(form));
    if (botcheck) return; // spam bot filled the hidden field

    setStatus('sending');
    try {
      await send(data);
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <h4>Thanks, your message is on its way.</h4>
        <p>I'll reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="row">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Your email
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="row">
        <label>
          Project type
          <select name="type" defaultValue="New web app">
            <option>New web app</option>
            <option>Fix or improve an existing app</option>
            <option>Landing page / website</option>
            <option>Dashboard / data UI</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          Budget (approx.)
          <select name="budget" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            <option>Under $500</option>
            <option>$500 – $2,000</option>
            <option>$2,000 – $5,000</option>
            <option>$5,000+</option>
          </select>
        </label>
      </div>
      <label>
        Tell me about your project
        <textarea name="message" rows="5" required placeholder="What do you need, and by when?" />
      </label>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="btn primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'error' && (
        <p className="form-error" role="alert">
          Sorry, the message couldn't be sent. Please email me at <EmailLink />
          {p.contact.phone && (
            <>
              {' '}or{' '}
              <a href={whatsappLink(`Hi ${p.shortName}, I'd like to discuss a project.`)} target="_blank" rel="noreferrer">
                message me on WhatsApp
              </a>
            </>
          )}
          .
        </p>
      )}
    </form>
  );
}

function Contact() {
  const { phone, phoneDisplay, linkedin, github } = p.contact;
  const wa = whatsappLink(`Hi ${p.shortName}, I'd like to discuss a project.`);
  return (
    <section id="contact" className="section contact reveal">
      <div className="container">
        <div className="center">
          <p className="kicker">Contact</p>
          <h3 className="section-title">Let's work together</h3>
          <p className="lead">
            Tell me about your project and I'll get back to you within 24 hours with next steps.
          </p>
        </div>
        <div className="contact-grid">
          <ContactForm />
          <ul className="contact-list">
            <li>
              <strong>Email</strong>
              <EmailLink />
            </li>
            {phone && (
              <li>
                <strong>Phone</strong>
                <a href={`tel:+${phone}`}>{phoneDisplay}</a>
              </li>
            )}
            {wa && (
              <li>
                <strong>WhatsApp</strong>
                <a href={wa} target="_blank" rel="noreferrer">
                  Chat on WhatsApp ↗
                </a>
              </li>
            )}
            {linkedin && (
              <li>
                <strong>LinkedIn</strong>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  View profile ↗
                </a>
              </li>
            )}
            {github && (
              <li>
                <strong>GitHub</strong>
                <a href={github} target="_blank" rel="noreferrer">
                  View code ↗
                </a>
              </li>
            )}
          </ul>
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

  const wa = whatsappLink(`Hi ${p.shortName}, I'd like to discuss a project.`);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Process />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer>
        <div className="footer-links">
          {p.contact.linkedin && (
            <a href={p.contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {p.contact.github && (
            <a href={p.contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          <EmailLink>Email</EmailLink>
        </div>
        © {new Date().getFullYear()} {p.name} · Built with React
      </footer>
      {wa && (
        <a className="wa-float" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
            />
          </svg>
        </a>
      )}
    </>
  );
}
