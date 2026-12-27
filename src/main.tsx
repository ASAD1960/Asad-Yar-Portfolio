import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { certs, email, github, linkedin, projects, resumeReady, skills } from './data';
import './style.css';

const nav = [['home','Home'],['about','About'],['projects','Projects'],['skills','Skills & Certifications'],['resume','Resume'],['contact','Contact']];
const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;

function Img({ src, alt }: { src: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return bad ? <div className="img ph">Add public{src}</div> : <img className="img" src={src} alt={alt} onError={() => setBad(true)} />;
}
function Hero({ tag, title, text, image, tall, cta }: { tag: string; title: string; text: string; image: string; tall?: boolean; cta?: [string, string] }) {
  return <section className={'wrap hero' + (tall ? ' tall' : '')}><div><p className="tag">{tag}</p><h1>{title}</h1><p className="lead">{text}</p>{cta && <a className="btn" href={cta[1]}>{cta[0]} →</a>}</div><Img src={image} alt={tag} /></section>;
}
const Stats = () => <section className="wrap sec"><p className="tag mid">By the numbers</p><div className="grid four">{[[projects.length,'Projects built'],[certs.length,'Certifications and simulations'],[skills.length,'Skill areas'],[2026,'BS Computer Science']].map(([n,l]) => <div className="stat rv" key={l}><b>{n}</b><span>{l}</span></div>)}</div></section>;
const Band = () => <section className="dark"><div className="wrap sec"><p className="tag">Live projects</p><div className="grid three">{projects.filter(p => p.live).slice(0,3).map(p => <Out className="seen rv" href={p.live!} key={p.name}><h3>{p.name}</h3><span>{p.kind}</span></Out>)}</div></div></section>;

const Home = () => {
  const featuredProjects = [
    {
      number: "01",
      name: "TERRAVANT",
      category: "AI-Powered Agricultural Intelligence Platform",
      description: "An agricultural intelligence platform combining crop insights, weather data, and predictive analytics to support better field-level decisions.",
      image: "/images/projects/terravant-home.webp",
      alt: "TERRAVANT agricultural intelligence application",
      stack: ["Python", "FastAPI", "React 18", "TypeScript", "Vite"],
      repo: "https://github.com/ASAD1960/TERRAVANT",
      live: "https://terravant.vercel.app/"
    },
    {
      number: "02",
      name: "AEGIS",
      category: "AI Agent / Intelligent Automation",
      description: "An AI agent platform that processes user requests, selects tools, maintains conversation context, and supports persistent user memory.",
      image: "/images/projects/aegis-2.webp",
      alt: "AEGIS AI agent application",
      stack: ["Python", "FastAPI", "Pydantic", "Next.js 16", "React 19"],
      repo: "https://github.com/ASAD1960/AEGIS",
      live: "https://aegis-cyan-phi.vercel.app/"
    },
    {
      number: "03",
      name: "SEAQ",
      category: "Search, Information Retrieval and Intelligent Discovery",
      description: "A local-first search engine that crawls webpages, builds its own index, and delivers keyword, semantic, and hybrid search results.",
      image: "/images/projects/seaq-home.webp",
      alt: "SEAQ search engine application",
      stack: ["Python", "FastAPI", "Next.js 15", "React 19", "TypeScript"],
      repo: "https://github.com/ASAD1960/SEAQ",
      live: null
    },
    {
      number: "04",
      name: "MediCore",
      category: "Healthcare Management / Digital Health Platform",
      description: "A healthcare management platform for handling appointments, consultations, prescriptions, laboratory orders, billing, and patient records.",
      image: "/images/projects/medicore-home.webp",
      alt: "MediCore healthcare management application",
      stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Node.js"],
      repo: "https://github.com/ASAD1960/MediCore",
      live: "https://medicore-snowy.vercel.app/login"
    }
  ];

  const domains = [
    {
      number: "01",
      name: "Full-Stack Development",
      description: "Complete web applications, from React and TypeScript interfaces to REST APIs, databases and deployment."
    },
    {
      number: "02",
      name: "Artificial Intelligence",
      description: "Applications that use language models and agent workflows, with clear boundaries between model providers and application logic."
    },
    {
      number: "03",
      name: "Machine Learning",
      description: "Crop, disease and yield models integrated into a working product, with models served through an inference runtime."
    },
    {
      number: "04",
      name: "Cybersecurity",
      description: "Security-focused tools: log analysis, rule-based detection and file integrity checking built on SHA-256 hashing."
    },
    {
      number: "05",
      name: "Backend Engineering",
      description: "FastAPI and Express services with validation, authentication, persistent storage and endpoint tests."
    },
    {
      number: "06",
      name: "Intelligent Automation",
      description: "Structured agent workflows, tool selection and report generation that reduce manual review work."
    }
  ];

  const highlights = [
    {
      number: "01",
      title: "AI and LLM integration",
      description: "AEGIS uses Cloudflare Workers AI and Ollama through a provider layer.",
      href: "https://github.com/ASAD1960/AEGIS"
    },
    {
      number: "02",
      title: "REST API architecture",
      description: "TERRAVANT (FastAPI) and MediCore (Express) expose REST backends to their frontends.",
      href: "https://github.com/ASAD1960/TERRAVANT"
    },
    {
      number: "03",
      title: "Authentication and authorization",
      description: "MediCore uses JWT and Argon2; AEGIS uses Supabase Auth.",
      href: "https://github.com/ASAD1960/MediCore"
    },
    {
      number: "04",
      title: "Database design and integration",
      description: "PostgreSQL with Prisma in MediCore; SQLite with duplicate prevention in SentinelX and SEAQ.",
      href: "https://github.com/ASAD1960/MediCore"
    },
    {
      number: "05",
      title: "Machine learning inference",
      description: "TERRAVANT includes crop, disease and yield models, with PyTorch and Scikit-learn.",
      href: "https://github.com/ASAD1960/TERRAVANT"
    },
    {
      number: "06",
      title: "ONNX model deployment",
      description: "ONNX Runtime is listed among TERRAVANT's model runtimes in its documentation.",
      href: "https://github.com/ASAD1960/TERRAVANT"
    },
    {
      number: "07",
      title: "Cloud application deployment",
      description: "TERRAVANT, AEGIS and MediCore are deployed to Vercel with live links.",
      href: "https://github.com/ASAD1960/TERRAVANT"
    },
    {
      number: "08",
      title: "Automated testing",
      description: "Pytest in TERRAVANT, AEGIS and SEAQ; Vitest and Supertest in MediCore; unittest in SentinelX.",
      href: "https://github.com/ASAD1960/AEGIS"
    }
  ];

  return (
    <>
      {/* HERO */}
      <section className="wrap home-hero">
        <div className="home-hero-copy">
          <p className="tag">FULL-STACK DEVELOPER</p>

          <h1>
            <span>Engineering</span>
            <span>Intelligent</span>
            <em>Digital Experiences.</em>
          </h1>

          <p className="home-hero-description">
            I'm Asad Yar, a Computer Science graduate focused on building full-stack applications and AI-powered software. I enjoy taking ideas from system architecture and development through testing and deployment.
          </p>

          <div className="home-hero-actions">
            <a className="btn" href="#home-work">Explore selected work →</a>
            <a className="home-subtle-link" href="#about">About me <span>→</span></a>
          </div>

          <div className="home-hero-meta">
            <div>
              <span>FOCUS</span>
              <p>Full-stack Development · AI · Machine Learning</p>
            </div>
            <div>
              <span>EDUCATION</span>
              <p>BS Computer Science · COMSATS University Islamabad, Abbottabad Campus · 2026</p>
            </div>
          </div>
        </div>

        <div className="home-hero-visual home-hero-profile">
  {/* HERO PERSONAL PORTRAIT V1 */}
  <img
    src="/images/asad-yar-portrait.png"
    alt="Portrait of Asad Yar"
    loading="eager"
    decoding="async"
  />
</div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="home-work" id="home-work">
        <div className="wrap sec">
          <div className="home-section-heading">
            <div>
              <p className="tag">01 — SELECTED WORK</p>
              <h2>Featured projects.</h2>
            </div>
            <a className="home-subtle-link" href="#projects">
              All projects <span>→</span>
            </a>
          </div>

          <div className="home-project-grid">
            {featuredProjects.map((project) => (
              <article className="home-project" key={project.name}>
                <a
                  className="home-project-image"
                  href="#projects"
                  aria-label={"View " + project.name + " project details"}
                >
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="home-project-number">{project.number}</span>
                </a>

                <div className="home-project-content">
                  <p className="home-project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="home-project-description">{project.description}</p>

                  <div className="home-tech-list">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {/* FEATURED PROJECT ACTION BUTTONS V1 */}
                  <div className="home-project-actions">
                    <Out
                      className="btn line project-action-button project-action-github"
                      href={project.repo}
                    ><span>GitHub</span></Out>

                    {project.live ? (
                      <Out
                        className="btn project-action-button project-action-live"
                        href={project.live}
                      ><span>Live App</span></Out>
                    ) : (
                      <button
                        type="button"
                        className="project-action-button project-action-unavailable"
                        disabled
                        aria-label="Live app not deployed"
                      >
                        Live App · Not deployed
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING DOMAINS */}
      <section className="home-domains alt">
        <div className="wrap sec">
          <div className="home-section-heading">
            <div>
              <p className="tag">02 — ENGINEERING DOMAINS</p>
              <h2>What I build and how I approach it.</h2>
            </div>
          </div>

          <div className="home-domain-grid">
            {domains.map((domain) => (
              <article className="home-domain" key={domain.number}>
                <span className="home-domain-number">{domain.number}</span>
                <h3>{domain.name}</h3>
                <p>{domain.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL HIGHLIGHTS */}
      <section className="home-highlights">
        <div className="wrap sec home-highlights-layout">
          <div className="home-highlight-intro">
            <p className="tag">03 — TECHNICAL HIGHLIGHTS</p>
            <h2>Verified in my repositories.</h2>
            <p>
              Each highlight is backed by code in my repositories and reflects engineering work I can demonstrate.
            </p>
          </div>

          <div className="home-highlight-list">
            {highlights.map((item) => (
              <article className="home-highlight" key={item.number}>
                <span className="home-highlight-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <a
  className="home-highlight-arrow"
  href={item.href}
  target="_blank"
  rel="noreferrer"
  aria-label={"View repository evidence for " + item.title}
>
  ↗
</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PANEL */}
      <section className="home-about">
        <div className="wrap sec">
          <div className="home-about-panel">
            <div>
              <p className="tag">04 — ABOUT</p>
              <h2>Building complete systems, end to end.</h2>
            </div>
            <div className="home-about-text">
              <p>
                My work spans software architecture, data processing, interface development, testing, and deployment. I'm particularly interested in developing practical AI-driven products and growing as a software engineer.
              </p>
              <a className="home-subtle-link" href="#about">
                Read the Full About Page <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT PANEL */}
      <section className="home-contact">
        <div className="wrap sec">
          <div className="home-contact-panel">
            <p className="tag">05 — CONTACT</p>
            <h2>Have an idea worth engineering?</h2>
            <p>
              I welcome conversations with recruiters, academic collaborators, and technology professionals.
            </p>
            <div className="home-contact-actions">
              <a className="btn" href="#contact">Get in touch <span>→</span></a>
              <Out href="https://github.com/ASAD1960">GitHub profile →</Out>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
const About = () => <><Hero tall tag="About Asad" title="The developer behind the projects." text="I build full-stack and AI applications, with a strong interest in cybersecurity and information retrieval." image="/images/profile.jpg" cta={['Get in touch','#contact']} />
  <section className="alt"><div className="story sec"><h2>I studied computer science to build things that work end to end.</h2><p>I completed my BS in Computer Science at COMSATS University Islamabad, Abbottabad Campus, in 2026. I am based in Okara, Pakistan.</p><p>My projects cover agricultural intelligence, a self-learning AI agent, clinic management, an independent search engine and desktop security tools.</p></div></section><Stats /><Band /></>;
const Projects = () => <><Hero tag="Projects" title="Built, shipped and open to read." text="Web platforms, AI systems and security tools, with source code on GitHub." image="/images/projects-hero.jpg" cta={['Visit my GitHub',github]} />
  <section className="alt"><div className="wrap sec grid two">{projects.map(p => <article className="card rv" key={p.name}><Img src={`/images/projects/${p.name.toLowerCase().replace(/ /g,'-')}.png`} alt={`${p.name} screenshot`} /><p className="tag">{p.kind}</p><h3>{p.name}</h3><p>{p.text}</p><p className="muted">{p.stack}</p><div className="actions">{p.live && <Out className="btn" href={p.live}>Open live site →</Out>}<Out className="btn line" href={p.repo}>View code</Out></div></article>)}</div></section></>;
const Rows = ({ rows }: { rows: [string,string,string?][] }) => <div className="rows">{rows.map(([a,b,url]) => <div className="row rv" key={a}><h3>{a}</h3><span>{b}</span>{url && <Out className="pill" href={url}>Verify</Out>}</div>)}</div>;
const Skills = () => <><Hero tag="Skills and certifications" title="The tools I work with." text="What I use across my projects, and the courses I have completed." image="/images/skills-hero.jpg" />
  <section className="alt"><div className="wrap sec"><h2>Skills</h2><div className="grid three">{skills.map(([a,b]) => <article className="card rv" key={a}><h3>{a}</h3><p>{b}</p></article>)}</div><h2>Certifications</h2><div className="grid three">{certs.map(([a,b,url]) => <article className="card rv" key={a}><h3>{a}</h3><p>{b}</p>{url && <Out className="pill" href={url}>Verify</Out>}</article>)}</div></div></section></>;
const Resume = () => <><section className="wrap sec"><p className="tag">Resume</p><h1>Education and work at a glance.</h1>{resumeReady ? <a className="btn" href="/resume.pdf" download>Download resume</a> : <a className="btn" href={`mailto:${email}?subject=Resume request`}>Request my resume</a>}</section>
  <section className="alt"><div className="wrap sec"><h2>Education</h2><Rows rows={[['BS Computer Science','COMSATS University Islamabad, Abbottabad Campus, 2026']]} /><h2>Projects</h2><Rows rows={projects.map(p => [p.name,p.kind])} /></div></section></>;

function Contact() {
  const [err, setErr] = useState<Record<string,string>>({}); const [note, setNote] = useState('');
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>; const x: Record<string,string> = {};
    if (!d.name.trim()) x.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(d.email)) x.email = 'Enter a valid email address.';
    if (d.message.trim().length < 10) x.message = 'Write at least 10 characters.';
    setErr(x); setNote('');
    if (Object.keys(x).length) return;
    // Replace this with a real email service call when one is connected.
    location.href = `mailto:${email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}`)}`;
    setNote('Send the draft from your email app to finish. If nothing opened, email me directly.');
  }
  const F = (n: string, label: string, el: ReactNode) => <label className={n}>{label}{el}{err[n] && <small role="alert">{err[n]}</small>}</label>;
  return <section className="wrap hero"><div><p className="tag">Contact</p><h1>Let’s start a conversation.</h1><p className="lead">For roles, collaboration or questions about my projects, reach out here.</p><p><a href={`mailto:${email}`}>{email}</a></p><p>Okara, Pakistan</p><p className="actions"><Out href={github}>GitHub</Out><Out href={linkedin}>LinkedIn</Out></p></div>
    <form className="card form" onSubmit={send} noValidate>{F('name','Name',<input name="name" autoComplete="name" />)}{F('email','Email',<input name="email" type="email" autoComplete="email" />)}{F('subject','Subject',<select name="subject"><option>General inquiry</option><option>Job opportunity</option><option>Collaboration</option></select>)}{F('message','Message',<textarea name="message" rows={4} />)}<button className="btn">Open email draft</button><p role="status">{note}</p></form></section>;
}
const pages: Record<string, () => JSX.Element> = { home: Home, about: About, projects: Projects, skills: Skills, resume: Resume, contact: Contact };

function App() {
  const get = () => { const h = location.hash.slice(1); return pages[h] ? h : 'home'; };
  const [page, setPage] = useState(get); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => { setPage(get()); setOpen(false); scrollTo(0,0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => {
    document.title = page === 'home' ? 'Asad Yar, Software Engineer' : `${nav.find(n => n[0] === page)![1]} | Asad Yar`;
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }));
    document.querySelectorAll('.rv').forEach(el => o.observe(el)); return () => o.disconnect();
  }, [page]);
  // PREMIUM HOMEPAGE SCROLL REVEALS
  useEffect(() => {
    const animationGroups = [
      {
        section: ".home-hero",
        items: [
          { selector: ".home-hero-copy > .tag", effect: "motion-from-left" },
          { selector: ".home-hero-copy h1", effect: "motion-from-left" },
          { selector: ".home-hero-description", effect: "motion-from-left" },
          { selector: ".home-hero-actions", effect: "motion-rise" },
          { selector: ".home-hero-meta", effect: "motion-rise" },
          { selector: ".home-hero-visual", effect: "motion-from-right" }
        ]
      },
      {
        section: ".home-work",
        items: [
          { selector: ".home-section-heading", effect: "motion-rise" },
          { selector: ".home-project", effect: "motion-project" }
        ]
      },
      {
        section: ".home-domains",
        items: [
          { selector: ".home-section-heading", effect: "motion-rise" },
          { selector: ".home-domain", effect: "motion-grid-item" }
        ]
      },
      {
        section: ".home-highlights",
        items: [
          { selector: ".home-highlight-intro", effect: "motion-from-left" },
          { selector: ".home-highlight", effect: "motion-row" }
        ]
      },
      {
        section: ".home-about",
        items: [
          { selector: ".home-about-panel > div:first-child", effect: "motion-from-left" },
          { selector: ".home-about-text", effect: "motion-from-right" }
        ]
      },
      {
        section: ".home-contact",
        items: [
          { selector: ".home-contact-panel", effect: "motion-contact" }
        ]
      },
      {
        section: "footer",
        items: [
          { selector: ".foot > div", effect: "motion-footer" },
          { selector: ".base", effect: "motion-rise" }
        ]
      }
    ];

    const observedSections: HTMLElement[] = [];

    animationGroups.forEach((group) => {
      document.querySelectorAll<HTMLElement>(group.section).forEach((section) => {
        section.classList.add("motion-section");

        group.items.forEach((item) => {
          section.querySelectorAll<HTMLElement>(item.selector).forEach((element, index) => {
            element.classList.add("motion-item", item.effect);
            element.style.setProperty(
              "--motion-delay",
              String(Math.min(index, 8) * 115) + "ms"
            );
          });
        });

        observedSections.push(section);
      });
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      observedSections.forEach((section) => {
        section.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -55px 0px"
      }
    );

    observedSections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [page]);
  // NEXT LEVEL POINTER RESPONSIVE MOTION
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!finePointer) return;

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".home-project")
    );

    const magneticElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".home-hero-actions .btn, .home-contact-actions .btn, header > .btn"
      )
    );

    const handleCardMove = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 5;
      const rotateY = (x - 0.5) * 5;

      card.style.setProperty(
        "--tilt-x",
        `${rotateX.toFixed(2)}deg`
      );

      card.style.setProperty(
        "--tilt-y",
        `${rotateY.toFixed(2)}deg`
      );

      card.style.setProperty(
        "--pointer-x",
        `${(x * 100).toFixed(1)}%`
      );

      card.style.setProperty(
        "--pointer-y",
        `${(y * 100).toFixed(1)}%`
      );
    };

    const resetCard = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;

      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    };

    const handleMagneticMove = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      const rect = element.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      element.style.setProperty(
        "--mag-x",
        `${(x * 7).toFixed(2)}px`
      );

      element.style.setProperty(
        "--mag-y",
        `${(y * 5).toFixed(2)}px`
      );
    };

    const resetMagnetic = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;

      element.style.removeProperty("--mag-x");
      element.style.removeProperty("--mag-y");
    };

    cards.forEach((card) => {
      card.addEventListener("pointermove", handleCardMove);
      card.addEventListener("pointerleave", resetCard);
    });

    magneticElements.forEach((element) => {
      element.addEventListener("pointermove", handleMagneticMove);
      element.addEventListener("pointerleave", resetMagnetic);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointermove", handleCardMove);
        card.removeEventListener("pointerleave", resetCard);
      });

      magneticElements.forEach((element) => {
        element.removeEventListener("pointermove", handleMagneticMove);
        element.removeEventListener("pointerleave", resetMagnetic);
      });
    };
  }, [page]);
  // CINEMATIC INTERACTION ENGINE V4
  useEffect(() => {
    const motionRoot = document.querySelector("main") || document.body;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (reducedMotion) return;

    const cleanup: Array<() => void> = [];

    const addListener = (
      element: HTMLElement | Window,
      name: string,
      handler: EventListener
    ) => {
      element.addEventListener(name, handler);
      cleanup.push(() => element.removeEventListener(name, handler));
    };

    const uniqueElements = (elements: HTMLElement[]) =>
      Array.from(new Set(elements));

    // Identify the major sections.
    const sections = uniqueElements([
      ...Array.from(motionRoot.querySelectorAll<HTMLElement>("section")),
      ...Array.from(motionRoot.querySelectorAll<HTMLElement>(
        ".home-hero, .home-domains, .home-highlights, .home-about, .home-contact"
      ))
    ]);

    sections.forEach((section) => {
      section.classList.add("cine-motion-section");

      const heading = section.querySelector<HTMLElement>("h1, h2");
      if (heading) heading.classList.add("cine-motion-heading");
    });

    // Identify individual interactive elements.
    const projectCards = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(".home-project")
    );

    const domainCards = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(
        ".home-domains article, .home-domains li, .home-domains .domain-card, .home-domains [class*='capability']"
      )
    );

    const highlightRows = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(
        ".home-highlights li, .home-highlights article, .home-highlights [class*='row'], .home-highlights [class*='highlight']"
      )
    );

    const heroVisuals = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(".home-hero-visual")
    );

    const aboutPanels = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(".home-about > div")
    );

    const contactPanels = Array.from(
      motionRoot.querySelectorAll<HTMLElement>(".home-contact > div")
    );

    // Pointer-responsive 3D motion.
    const bindTilt = (element: HTMLElement, strength: number) => {
      element.classList.add("cine-tilt-card");

      const onMove = (event: Event) => {
        const pointer = event as PointerEvent;
        const rect = element.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const x = (pointer.clientX - rect.left) / rect.width - 0.5;
        const y = (pointer.clientY - rect.top) / rect.height - 0.5;

        element.style.setProperty(
          "--cine-rotate-x",
          `${(-y * strength).toFixed(2)}deg`
        );
        element.style.setProperty(
          "--cine-rotate-y",
          `${(x * strength).toFixed(2)}deg`
        );

        element.style.setProperty(
          "--cine-pointer-x",
          `${((x + 0.5) * 100).toFixed(1)}%`
        );
        element.style.setProperty(
          "--cine-pointer-y",
          `${((y + 0.5) * 100).toFixed(1)}%`
        );

        element.classList.add("cine-card-hot");
      };

      const onLeave = () => {
        element.style.setProperty("--cine-rotate-x", "0deg");
        element.style.setProperty("--cine-rotate-y", "0deg");
        element.classList.remove("cine-card-hot");
      };

      addListener(element, "pointermove", onMove);
      addListener(element, "pointerleave", onLeave);
    };

    if (finePointer) {
      projectCards.forEach((card) => {
        card.classList.add("cine-project-card");
        bindTilt(card, 6);
      });

      domainCards.forEach((card) => {
        card.classList.add("cine-domain-card");
        bindTilt(card, 5);
      });

      highlightRows.forEach((row) => {
        row.classList.add("cine-highlight-row");

        const onEnter = () => row.classList.add("cine-row-hot");
        const onLeave = () => row.classList.remove("cine-row-hot");

        addListener(row, "pointerenter", onEnter);
        addListener(row, "pointerleave", onLeave);
      });

      aboutPanels.forEach((panel) => bindTilt(panel, 2.5));
      contactPanels.forEach((panel) => bindTilt(panel, 3));
      heroVisuals.forEach((visual) => bindTilt(visual, 4));

      // Magnetic movement for important links and buttons.
      const magneticItems = Array.from(
        document.querySelectorAll<HTMLElement>(
          "header .btn, header > a.btn, main a.btn:not(.project-action-button), main button, .home-contact a"
        )
      );

      magneticItems.forEach((element) => {
        element.classList.add("cine-magnetic");

        const onMove = (event: Event) => {
          const pointer = event as PointerEvent;
          const rect = element.getBoundingClientRect();

          const x = pointer.clientX - rect.left - rect.width / 2;
          const y = pointer.clientY - rect.top - rect.height / 2;

          element.style.setProperty("--cine-mag-x", `${(x * 0.16).toFixed(1)}px`);
          element.style.setProperty("--cine-mag-y", `${(y * 0.16).toFixed(1)}px`);
        };

        const onLeave = () => {
          element.style.setProperty("--cine-mag-x", "0px");
          element.style.setProperty("--cine-mag-y", "0px");
        };

        addListener(element, "pointermove", onMove);
        addListener(element, "pointerleave", onLeave);
      });

      // Interactive image movement inside project cards.
      const projectImages = Array.from(
        motionRoot.querySelectorAll<HTMLElement>(".home-project-image")
      );

      projectImages.forEach((container) => {
        const image = container.querySelector<HTMLElement>("img");
        if (!image) return;

        const onMove = (event: Event) => {
          const pointer = event as PointerEvent;
          const rect = container.getBoundingClientRect();

          const x = (pointer.clientX - rect.left) / rect.width - 0.5;
          const y = (pointer.clientY - rect.top) / rect.height - 0.5;

          image.style.setProperty("--cine-image-x", `${(-x * 14).toFixed(1)}px`);
          image.style.setProperty("--cine-image-y", `${(-y * 12).toFixed(1)}px`);

          container.classList.add("cine-image-hot");
        };

        const onLeave = () => {
          image.style.setProperty("--cine-image-x", "0px");
          image.style.setProperty("--cine-image-y", "0px");
          container.classList.remove("cine-image-hot");
        };

        addListener(container, "pointermove", onMove);
        addListener(container, "pointerleave", onLeave);
      });

      // Adjacent domain cards respond to the active card.
      domainCards.forEach((card) => {
        const parent = card.parentElement;
        if (!parent) return;

        const onEnter = () => {
          domainCards.forEach((other) => {
            if (other !== card && other.parentElement === parent) {
              other.classList.add("cine-neighbor-muted");
            }
          });
        };

        const onLeave = () => {
          domainCards.forEach((other) =>
            other.classList.remove("cine-neighbor-muted")
          );
        };

        addListener(card, "pointerenter", onEnter);
        addListener(card, "pointerleave", onLeave);
      });

      // Each section tracks the cursor independently.
      sections.forEach((section) => {
        const onMove = (event: Event) => {
          const pointer = event as PointerEvent;
          const rect = section.getBoundingClientRect();

          const x = (pointer.clientX - rect.left) / rect.width - 0.5;
          const y = (pointer.clientY - rect.top) / rect.height - 0.5;

          section.style.setProperty(
            "--cine-heading-x",
            `${(x * 5).toFixed(1)}px`
          );
          section.style.setProperty(
            "--cine-heading-y",
            `${(y * 3).toFixed(1)}px`
          );

          section.classList.add("cine-section-hot");
        };

        const onLeave = () => {
          section.style.setProperty("--cine-heading-x", "0px");
          section.style.setProperty("--cine-heading-y", "0px");
          section.classList.remove("cine-section-hot");
        };

        addListener(section, "pointermove", onMove);
        addListener(section, "pointerleave", onLeave);
      });
    }

    // Scroll-aware section progress and active-section state.
    let scrollFrame = 0;

    const updateScrollProgress = () => {
      scrollFrame = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const start = window.innerHeight * 0.88;
        const end = -rect.height * 0.12;

        const progress = Math.max(
          0,
          Math.min(1, (start - rect.top) / (start - end))
        );

        section.style.setProperty("--cine-progress", progress.toFixed(3));

        if (rect.top < window.innerHeight * 0.72 &&
            rect.bottom > window.innerHeight * 0.2) {
          section.classList.add("cine-section-in-view");
        } else {
          section.classList.remove("cine-section-in-view");
        }
      });
    };

    const onScroll = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    addListener(window, "scroll", onScroll);
    addListener(window, "resize", onScroll);
    updateScrollProgress();

    // Reveal section elements as they enter the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cine-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -5% 0px"
      }
    );

    [...sections, ...projectCards, ...domainCards, ...highlightRows].forEach(
      (element) => observer.observe(element)
    );

    cleanup.push(() => observer.disconnect());

    return () => {
      cleanup.forEach((dispose) => dispose());

      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
      }
    };
  }, []);


  // LIQUID MAGNIFICATION NAVBAR V6
  useEffect(() => {
    const navElement = document.querySelector<HTMLElement>("header nav");
    if (!navElement) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const links = Array.from(
      navElement.querySelectorAll<HTMLElement>("a")
    );

    if (!links.length) return;

    links.forEach((link) => {
      link.removeAttribute('title');
      link.removeAttribute('data-tooltip');
    });

    const handleMove = (event: PointerEvent) => {
      links.forEach((link) => {
        const rect = link.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distance = Math.abs(event.clientX - center);

        const influence = Math.exp(
          -(distance * distance) / (2 * 30 * 30)
        );

        const scale = 1 + influence * 0.32;
        const lift = influence * 3.5;
        const glass = influence * 0.9;

        link.style.setProperty(
          "--nav-mag-scale",
          scale.toFixed(3)
        );

        link.style.setProperty(
          "--nav-mag-lift",
          `${(-lift).toFixed(2)}px`
        );

        link.style.setProperty(
          "--nav-mag-glass",
          glass.toFixed(3)
        );
      });
    };

    const resetMagnification = () => {
      links.forEach((link) => {
        link.style.setProperty("--nav-mag-scale", "1");
        link.style.setProperty("--nav-mag-lift", "0px");
        link.style.setProperty("--nav-mag-glass", "0");
      });
    };

    navElement.addEventListener("pointermove", handleMove);
    navElement.addEventListener("pointerleave", resetMagnification);

    return () => {
      navElement.removeEventListener("pointermove", handleMove);
      navElement.removeEventListener("pointerleave", resetMagnification);
      resetMagnification();
    };
  }, []);
const Page = pages[page];
  return <><header><a className="logo" href="#home">Asad Yar</a><button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button><nav className={open ? 'open' : ''}>{nav.map(([id,l]) => <a key={id} href={'#'+id} aria-current={page === id ? 'page' : undefined}>{l}</a>)}</nav><a className="btn small" href="#contact">Hire Asad</a></header>
    <main key={page}><Page /></main>
    <footer className="dark"><div className="wrap"><div className="grid foot"><div><h3>Asad Yar</h3><p>Full-stack, AI and security software. Based in Okara, Pakistan.</p></div><div><p className="tag">Explore</p>{nav.slice(1,5).map(([id,l]) => <a key={id} href={'#'+id}>{l}</a>)}</div><div><p className="tag">Connect</p><a href="#contact">Contact</a></div><div><p className="tag">Say hello</p><a className="btn light" href={`mailto:${email}`}>Email me →</a></div></div><div className="base"><span>© 2026 Asad Yar. All rights reserved.</span><span className="actions"><Out href={github}>GitHub</Out><Out href={linkedin}>LinkedIn</Out></span></div></div></footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);
