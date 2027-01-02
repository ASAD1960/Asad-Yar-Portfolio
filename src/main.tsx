import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { certs, email, github, linkedin, projects, resumeReady, skills } from './data';
import './style.css';
const nav = [['home','Home'],['about','About'],['projects','Projects'],['skills','Skills & Certifications'],['resume','Resume'],['contact','Contact']];
type SocialName = "github" | "linkedin" | "email";

const SocialIcon = ({ name }: { name: SocialName }) => (
  <svg
    className={`social-icon social-icon-${name}`}
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {name === "email" ? (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </>
    ) : name === "linkedin" ? (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18M10 12v2h4v-2" />
      </>
    ) : (
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    )}
  </svg>
);

const SocialLink = ({ href, name, label }: {
  href: string; name: SocialName; label: string;
}) => (
  <Out className="social-link" href={href}>
    <SocialIcon name={name} />
    <span>{label}</span>
  </Out>
);

const SocialLinks = ({ className = "", showLabels = false }: {
  className?: string; showLabels?: boolean;
}) => (
  <div className={`social-links ${showLabels ? "with-labels" : "icon-only"} ${className}`}>
    <SocialLink name="email" label="Email" href={`mailto:${email}`} />
    <SocialLink name="linkedin" label="LinkedIn" href={linkedin} />
    <SocialLink name="github" label="GitHub" href={github} />
  </div>
);

const HomeBrandSocialLinks = () => (
  <div className="social-links icon-only home-social-links">
    <Out className="social-link" href={`mailto:${email}`}>
      <svg className="contact-brand-icon" viewBox="0 0 24 24" aria-label="Email">
        <path fill="#EA4335" d="M2 6.5A2.5 2.5 0 0 1 6 4.55L12 9l6-4.45A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1V7.1l-7 5.2-7-5.2V20H4a2 2 0 0 1-2-2z"/>
        <path fill="#4285F4" d="M2 6.5A2.5 2.5 0 0 1 4.5 4H5v16H4a2 2 0 0 1-2-2z"/>
        <path fill="#34A853" d="M19 4h.5A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1z"/>
      </svg>
      <span>Email</span>
    </Out>
    <Out className="social-link" href={linkedin}>
      <svg className="contact-brand-icon" viewBox="0 0 24 24" aria-label="LinkedIn">
        <path fill="#0A66C2" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.8a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.46 2.84-1.46 3.04 0 3.6 2 3.6 4.6V18Z"/>
      </svg>
      <span>LinkedIn</span>
    </Out>
    <Out className="social-link" href={github}>
      <svg className="contact-brand-icon" viewBox="0 0 24 24" aria-label="GitHub">
        <path fill="#24292F" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
      </svg>
      <span>GitHub</span>
    </Out>
  </div>
);
const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;

function Img({ src, alt }: { src: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return bad ? <div className="img ph">Add public{src}</div> : <img className="img" src={src} alt={alt} onError={() => setBad(true)} />;
}
function Hero({ tag, title, text, image, tall, portrait, cta }: { tag: string; title: string; text: string; image: string; tall?: boolean; portrait?: boolean; cta?: [string, string] }) {
  return <section className={'wrap hero' + (tall ? ' tall' : '')}><div><p className="tag">{tag}</p><h1>{title}</h1><p className="lead">{text}</p>{cta && <a className="btn" href={cta[1]}>{cta[0]}</a>}</div>{portrait ? <div className="home-hero-visual home-hero-profile"><Img src={image} alt={tag} /></div> : <Img src={image} alt={tag} />}</section>;
}
const Band = () => <section className="dark"><div className="wrap sec"><p className="tag">Live projects</p><div className="grid three">{projects.filter(p => p.live).slice(0,3).map(p => <Out className="seen rv" href={p.live!} key={p.name}><h3>{p.name}</h3><span>{p.kind}</span></Out>)}</div></div></section>;

const Home = () => {
  const featuredProjects = [
    {
      number: "01",
      name: "TERRAVANT",
      category: "AI-Powered Agricultural Intelligence Platform",
      description: "An agricultural intelligence platform combining crop insights, weather data, and predictive analytics to support better field-level decisions.",
      image: "/images/projects/terravant-project.webp",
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
      image: "/images/projects/aegis-project.webp",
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
      image: "/images/projects/seaq-project.webp",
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
      image: "/images/projects/medicore-project.webp",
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
          <p className="tag">ENGINEERING &middot; AI &middot; INFORMATION SYSTEMS</p>

          <h1>
            <span>Understanding Systems.</span>
            <span>Engineering Solutions.</span>
            <em>Building What's Next.</em>
          </h1>

          <p className="home-hero-description">
            I'm Asad Yar, a Computer Science graduate with a focus on full-stack engineering, artificial intelligence, machine learning, and cybersecurity. I develop intelligent, secure, and scalable software solutions, combining thoughtful system design with practical engineering to build reliable applications that solve real-world problems.
          </p>

          <div className="home-hero-actions">
            <a className="btn" href="#home-work">Explore selected work</a>
            <a className="home-subtle-link" href="#about">About me</a>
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
              <p className="tag">SELECTED WORK</p>
              <h2>Featured projects.</h2>
            </div>
            <a className="home-subtle-link" href="#projects">
              All projects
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

                    {project.live && (
                      <Out
                        className="btn project-action-button project-action-live"
                        href={project.live}
                      ><span>Live App</span></Out>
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
              <p className="tag">ENGINEERING DOMAINS</p>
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
            <p className="tag">TECHNICAL HIGHLIGHTS</p>
            <h2>Verified in my repositories.</h2>
            <p>
              Each highlight is backed by code in my repositories and reflects engineering work I can demonstrate.
            </p>
          </div>

          <div className="home-highlight-list">
            {highlights.map((item) => (
              <a className="home-highlight" key={item.number} href={item.href} target="_blank" rel="noreferrer" aria-label={"View repository evidence for " + item.title}>
                <span className="home-highlight-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PANEL */}
      <section className="home-about">
        <div className="wrap sec">
          <div className="home-about-panel">
            <div>
              <p className="tag">ABOUT</p>
              <h2>Building complete systems, end to end.</h2>
            </div>
            <div className="home-about-text">
              <p>
                My work spans software architecture, data processing, interface development, testing, and deployment. I'm particularly interested in developing practical AI-driven products and growing as a software engineer.
              </p>
              <a className="home-subtle-link" href="#about">
                Read the Full About Page
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT PANEL */}
      <section className="home-contact">
        <div className="wrap sec">
          <div className="home-contact-panel">
            <p className="tag">CONTACT</p>
            <h2>Have an idea worth engineering?</h2>
            <p>
              I welcome conversations with recruiters, academic collaborators, and technology professionals.
            </p>
            <div className="home-contact-actions">
              <a className="btn" href="#contact">Get in touch</a>
              <HomeBrandSocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
const About = () => <><Hero tall tag="About Asad" title="Exploring the Intersection of Software, AI &amp; Intelligent Systems." text="I am a Computer Science graduate specializing in full-stack engineering, artificial intelligence, machine learning and cybersecurity. My work centers on designing modern software systems and developing intelligent, secure applications that address real-world challenges." image="/images/asad-yar-portrait.png" portrait cta={['Get in touch','#contact']} />
  <section className="alt">
    <div className="story sec">
      <h2>Exploring technology. Building practical solutions.</h2>

      <p>I am a Computer Science graduate with a strong interest in the architecture, development, and practical application of modern software systems. My interests span full-stack engineering, artificial intelligence, machine learning and cybersecurity. I focus on building secure applications and intelligent systems that address real-world challenges.</p>

      <p>I approach software development as a combination of analytical thinking, system design, and implementation. I am interested not only in how an application works from the user's perspective, but also in the architecture, data processing, backend services, and engineering decisions that make it work reliably.</p>

      <h3>Education</h3>
      <p><strong>BS Computer Science</strong> &middot; COMSATS University Islamabad &middot; 2025</p>
      <p>Based in Okara District, Punjab, Pakistan.</p>

      <h3>Selected Development Work</h3>

      <p><strong>TERRAVANT.</strong> An agricultural intelligence platform integrating crop insights, weather information, disease detection, and predictive capabilities. This project brings together full-stack development and machine learning to address practical challenges in agriculture.</p>

      <p><strong>AEGIS.</strong> An AI agent platform that processes user requests, selects appropriate tools, maintains conversational context, and supports intelligent workflows. Its development has involved exploring agent architecture, language model integration, and application-level orchestration.</p>

      <p><strong>SEAQ.</strong> A search and information retrieval system that crawls webpages, maintains an independent search index, and supports keyword, semantic, and hybrid search. The project reflects my interest in search architecture and making information more accessible.</p>

      <p><strong>MediCore.</strong> A healthcare management application covering appointments, consultations, prescriptions, laboratory orders, billing, and patient records. Its development involves application architecture, backend services, database integration, and structured healthcare workflows.</p>

      <p><strong>SentinelX and CyberIncident.</strong> Cybersecurity-oriented projects involving security log processing, custom detection logic, security analysis, and application development. These projects have strengthened my interest in understanding security challenges through practical software engineering.</p>

      <p>Working across these projects has given me exposure to different stages of application development, from interface implementation and backend architecture to database integration, testing, and deployment.</p>

      <h3>Technical Skills and Technologies</h3>

      <p><strong>Programming and application development.</strong> I work with Python, JavaScript, TypeScript, and SQL. My frontend development experience includes React.js, Next.js, and Tailwind CSS, while my backend work includes FastAPI, Node.js, and REST API development.</p>

      <p><strong>Databases and data management.</strong> I have worked with PostgreSQL, Supabase PostgreSQL, and SQLite, including database integration, relational data management, and persistent application storage.</p>

      <p><strong>Artificial intelligence and machine learning.</strong> My project work includes integrating language models, developing AI-powered application workflows, and working with machine learning models and inference systems. Technologies I have explored in this area include PyTorch, Scikit-learn, and ONNX Runtime.</p>

      <p><strong>Search and information retrieval.</strong> I have explored web crawling, search indexing, keyword retrieval, semantic search, and hybrid retrieval approaches through the development of SEAQ.</p>

      <p><strong>Cybersecurity and development tools.</strong> My practical work includes Python-based log parsing, custom detection mechanisms, file integrity checking, and security analysis. I also work with Git, GitHub, Vercel, Matplotlib, and Tkinter.</p>

      <h3>Engineering Approach</h3>

      <p><strong>Understanding the problem.</strong> I believe effective development begins with understanding requirements and identifying the underlying problem. I consider the intended purpose, system constraints, and expected behaviour before choosing an implementation approach.</p>

      <p><strong>System architecture and maintainability.</strong> I value clear application structure, separation of responsibilities, reusable components, and well-defined interactions between system layers. I aim to keep implementations understandable and maintainable as applications evolve.</p>

      <p><strong>Integration and reliability.</strong> I pay attention to how frontend interfaces, backend services, databases, and external APIs communicate. Data validation, authentication, error handling, and consistent application behaviour are important considerations in my development process.</p>

      <p><strong>Testing and continuous refinement.</strong> I consider testing, debugging, and reviewing implementation decisions essential parts of software development. I prefer identifying and addressing problems systematically rather than relying solely on whether an application appears to work.</p>

      <p><strong>Security-conscious development.</strong> My interest in cybersecurity influences how I think about application security, authentication, authorization, input validation, and data handling. I believe security and reliability should be considered throughout the development process.</p>

      <h3>Professional Interests and Continuous Learning</h3>

      <p>I remain interested in advancing my understanding of software architecture, applied artificial intelligence, machine learning systems, cybersecurity, and information retrieval. I regularly develop my technical knowledge through independent learning, technical research, experimentation, and hands-on project development.</p>

      <p>I am particularly interested in opportunities where I can contribute to software development, collaborate with experienced professionals, learn established engineering practices, and take on meaningful technical challenges. I value environments that encourage thoughtful problem-solving, accountability, and continuous professional growth.</p>

      <p>I welcome connections with software engineers, developers, researchers, and technology professionals who share an interest in building useful and well-engineered software.</p>

      <p><strong>I look forward to learning, contributing, and building meaningful technology through engineering.</strong></p>
    </div>
  </section><Band /></>;const projectHighlights: Record<string, string[]> = {
  TERRAVANT: [
    "Crop Recommendation: Evaluates agricultural input conditions and generates data-driven crop suggestions through a dedicated machine-learning workflow.",
    "Plant Disease Detection: Analyzes uploaded plant images using a 38-class PlantVillage classification model.",
    "Cotton Disease Detection: Provides a dedicated seven-class cotton disease classification workflow using MobileNetV3-Small.",
    "Yield Prediction: Processes agricultural and field information through machine-learning models to estimate agricultural production.",
    "Fertilizer Guidance: Provides structured fertilizer recommendations using crop and agricultural input information.",
    "Farm and Field Management: Organizes farm and field records and maintains agricultural information for platform workflows.",
    "Weather Intelligence: Integrates Open-Meteo forecasts and field-level weather information.",
    "Dashboard: Combines weather information, prediction activity, and agricultural insights in a centralized interface.",
    "Analytics: Visualizes agricultural and platform information, with activity filtering across different time periods.",
    "Notifications and Administration: Includes in-app notifications, administrative dashboards, and centralized platform management.",
    "Frontend: Uses React 18, TypeScript, Vite, React Router, and TanStack Query for reusable interfaces, navigation, and API data management.",
    "Backend: Uses Python and FastAPI to expose REST APIs and organize application services and integrations.",
    "Database: Uses PostgreSQL for relational data persistence.",
    "Machine Learning: Uses Scikit-learn for agricultural prediction models and PyTorch for deep-learning workflows.",
    "Model Inference: Supports ONNX Runtime, Joblib, and TorchScript for model packaging and execution.",
    "Visualization and Integration: Uses Recharts for charts and Open-Meteo for external weather information.",
    "Deployment: Uses Git and GitHub for version control and Vercel for frontend hosting."
  ],
  AEGIS: [
    "Agent Processing: Accepts natural-language requests, identifies tasks, determines an execution path, and generates context-aware responses.",
    "Task Routing: Separates request processing, task parsing, tool selection, and execution into dedicated agent components.",
    "Modular Tool System: Uses a tool registry and shared tool interface so additional capabilities can be integrated without redesigning the agent engine.",
    "Available Tools: Includes calculator, text-processing, data-analysis, and CSV-processing workflows.",
    "Multiple LLM Providers: Integrates Cloudflare Workers AI for cloud-hosted language models and Ollama for locally running models.",
    "Provider Architecture: Keeps model-provider integrations separate from the agent workflow so different execution environments can be configured.",
    "Persistent Personal Memory: Stores supported user-specific information separately from ordinary conversation history and retrieves relevant memories for future interactions.",
    "Memory Extraction and Organization: Supports extraction of explicit personal statements, memory categorization, and user-associated storage.",
    "Memory Corrections and Versioning: Replaces outdated active facts with corrected information while retaining previous versions as superseded history.",
    "Memory Management: Supports retrieval, history review, correction, and deletion of stored personal memories.",
    "Database Abstraction: Uses SQLite as the default local database and includes a configurable PostgreSQL backend. Real PostgreSQL integration testing remains outstanding.",
    "Authentication and Ownership: Integrates Supabase Auth, validates authentication tokens in the backend, and associates conversations and memories with authenticated user identities.",
    "Conversation Management: Supports creating, retrieving, opening, and deleting conversations and saving their messages independently of the personal memory system.",
    "Feedback-Based Learning: Includes feedback collection, analysis, performance-based selection, and learning strategy components connected to the agent workflow.",
    "Research Qualification: Feedback-driven adaptation is an active research question; measurable improvement in task success and reduced repeated errors has not yet been established.",
    "Benchmarking Framework: Includes scenario families, dataset generation, validation, splitting, processing pipelines, benchmark execution, evaluation, analytics, and experiment storage.",
    "Data Processing: Supports data uploads and CSV-oriented processing through the backend tool architecture.",
    "Application Interface: Uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4 for conversational interaction, conversation history, application status, tool information, and responsive appearance options.",
    "API Architecture: Uses FastAPI, Pydantic, and Uvicorn for backend services covering health, status, tools, agent tasks, uploads, conversations, and personal memory.",
    "Testing and Quality: Includes Pytest backend tests and TypeScript compiler checks. The latest documented full local test run reports 558 passing tests.",
    "Deployment: The frontend is deployed through Vercel, with backend hosting configurable separately."
  ],
  MediCore: [
    "Platform Architecture: A healthcare administration system built with a modular monolithic backend and a separately developed React frontend.",
    "Patient Management: Supports patient registration, record retrieval and updates, archiving, search, pagination, duplicate detection, and automatically generated patient identifiers such as PAT-00001.",
    "Doctor Management: Organizes doctor records and supports doctor registration and scheduling-related workflows.",
    "Appointment Scheduling: Coordinates patients, doctors, appointment slots, and scheduling statuses through structured workflows.",
    "Scheduling Safeguards: Includes doctor schedule validation, slot-duration validation, appointment overlap checks, organization timezone handling, and protection against conflicting schedule changes.",
    "Transactional Scheduling: Uses transaction-based appointment creation to help maintain consistency when scheduling operations modify related records.",
    "Appointment Lifecycle: Supports scheduling states including SCHEDULED, CONFIRMED, CHECKED_IN, WAITING, and IN_CONSULTATION.",
    "Consultation Management: Connects appointments and patient records with clinical encounter documentation. Clinical decisions remain the responsibility of qualified healthcare professionals.",
    "Prescription Management: Maintains structured prescription records associated with clinical workflows without claiming automated medication administration or pharmacy dispensing.",
    "Laboratory Operations: Includes test catalogs, test definitions, pricing, laboratory orders, sample collection, processing status, result entry, and result verification.",
    "Laboratory Workflow: Organizes the lifecycle REQUESTED, SAMPLE_COLLECTED, PROCESSING, RESULT_ENTERED, and VERIFIED.",
    "Billing and Payments: Provides invoice management, invoice details, payment recording, and payment history. Payment gateway integration and accounting reconciliation are not assumed.",
    "Dashboard and Activity: Provides an organizational overview and navigation across healthcare administration modules.",
    "Audit Visibility: Includes audit logs and activity records for selected application operations.",
    "Multi-Tenant Design: Uses organization identifiers to scope organization-owned records within a shared application architecture.",
    "Authentication: Uses JWT-based authentication, HTTP-only authentication cookies, and Argon2 password hashing.",
    "Authorization: Implements authentication middleware and role- and permission-based backend access checks for protected operations.",
    "Role Structure: Defines organization administrator, receptionist, doctor, and accountant roles, with permission domains covering patients, doctors, appointments, consultations, prescriptions, billing, reports, user management, and audit visibility.",
    "Database and ORM: Uses PostgreSQL for persistent relational data and Prisma for database access, schema management, migrations, and application queries.",
    "Request Validation: Uses Zod for schema validation and structured input handling.",
    "Frontend Engineering: Uses React 18, TypeScript, Vite, and React Router for the single-page application and client-side navigation.",
    "State and API Management: Uses Zustand for application state and TanStack Query for API requests, caching, and synchronization.",
    "Interface Styling: Uses Tailwind CSS for responsive application components and consistent interface styling.",
    "Backend Engineering: Uses Node.js, Express.js, and TypeScript for REST APIs, authentication, middleware, and healthcare business logic.",
    "Testing: Uses Vitest and Supertest for automated testing of backend logic and HTTP endpoints.",
    "Historical Test Result: Project documentation records a previous backend test run with 45 passing tests across seven test files. This is a historical result, not a claim that the current revision has just been tested.",
    "Production Routing: Uses Vercel configuration to route API requests to the backend and frontend paths to the Vite single-page application.",
    "Deployment: Uses separate frontend and backend services with Vercel hosting and production routing configuration.",
    "Development Scope: The project remains under active development and is not presented as a certified electronic health record or clinically validated medical system."
  ],
  SEAQ: [
    "Crawls webpages and constructs an independent search index from collected content.",
    "Uses BM25 for relevance scoring based on query terms and document content.",
    "Includes TF-IDF retrieval as another lexical search signal.",
    "Uses PageRank to incorporate link-based importance into result ranking.",
    "Adds MiniLM-based semantic retrieval to identify conceptually related content.",
    "Combines lexical and semantic signals through a hybrid search approach.",
    "Uses a Python FastAPI backend for search and indexing services.",
    "Pairs the backend with a Next.js and React interface for search interaction."
  ],
  SentinelX: [
    "Uses a custom Python log parser to process security log data for analysis.",
    "Runs parsed information through a detection engine to identify suspicious activity.",
    "Ranks IP-related risk indicators to help prioritize events for review.",
    "Presents security analysis through a desktop interface built with Tkinter.",
    "Uses Matplotlib charts to make patterns and analytical findings easier to inspect.",
    "Supports PDF and CSV reporting for exporting findings.",
    "Uses SQLite for local application data management."
  ],
  "Campus-Loop": [
    "Focuses on marketplace listings for a university and campus community.",
    "Provides a dedicated workflow for browsing and publishing marketplace listings.",
    "Uses Next.js and React for the web application interface.",
    "Integrates Supabase with PostgreSQL for application data services.",
    "Uses Tailwind CSS for interface styling.",
    "Developed collaboratively as part of a three-member project team."
  ],
  "File Integrity Monitor": [
    "Lets users select a directory and create a reference baseline for its files.",
    "Calculates SHA-256 hashes to verify file contents during later scans.",
    "Identifies new, modified, and deleted files by comparing scans against the saved baseline.",
    "Uses HMAC verification to help detect unauthorized changes to saved baseline data.",
    "Stores scan history in SQLite, with search and filtering for reviewing previous results.",
    "Supports configurable recurring scans for repeated integrity checks.",
    "Presents color-coded scan results and generates detailed text reports.",
    "Exports scan history to CSV for further review."
  ],

  CyberIncident: [
    "Provides authenticated, structured reporting for cybersecurity incidents, replacing scattered informal reporting channels.",
    "Supports reporter, analyst, and administrator workflows through role-based permissions.",
    "Tracks incident status transitions and provides timelines, history, and related report information.",
    "Uses Supabase Auth, server-side authorization checks, PostgreSQL Row Level Security, and restricted column grants as complementary security layers.",
    "Controls reporter-visible notes and timeline events separately from internal information.",
    "Protects incident history and audit records through append-only controls, database triggers, and validated database workflow functions.",
    "Stores evidence in private Supabase Storage, validating file extensions and signatures and generating controlled storage paths.",
    "Records SHA-256 evidence hashes and uses short-lived signed URLs for controlled downloads.",
    "Includes evidence-operation auditing and configurable administrator evidence access, disabled by default.",
    "Provides dashboard summaries, Recharts visualizations, incident notifications, and report views. Notifications are in-app rather than email-based.",
    "Supports CSV exports with spreadsheet-formula-injection protection and explicit reporting when export row limits are reached.",
    "Uses Zod input validation, generic authentication responses, rate limiting, security headers, and Content Security Policy.",
    "Organizes the implementation into application routes, Server Actions, service modules, validation schemas, workflow rules, and Supabase security helpers."
  ],};

const Projects = () => <>
  <Hero
    tag="Selected work"
    title="Engineering Ideas Into Working Systems."
    text="Explore a collection of projects across full-stack development, artificial intelligence, machine learning, and cybersecurity. Each project highlights the problem, technical approach, architecture, and implementation."
    image="/images/projects/terravant-home.webp"
  />
  <section className="projects-showcase-page">
    <div className="projects-showcase-list">
      {projects.map((p, index) => (
        <article
          className="project-case-study rv"
          key={p.name}
          id={`project-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
          aria-labelledby={`project-title-${index}`}
        >
          <div className="project-case-heading">
            <div>
              <h2 id={`project-title-${index}`}>{p.name}</h2>
              <p className="project-case-kind">{p.kind}</p>
            </div>
          </div>

          <div className="project-case-image">
            {p.image ? (
              <Img src={p.image} alt={`${p.name} project screenshot`} />
            ) : (
              <div
                className="project-case-placeholder"
                role="img"
                aria-label={`${p.name} screenshot is not available`}
              >
                <span className="tag">PROJECT PREVIEW</span>
                <span>{p.name}</span>
                <small>Screenshot not available</small>
              </div>
            )}
          </div>

          <div className="project-case-grid">
            <div className="project-case-overview">
              <p className="tag">OVERVIEW</p>
              <p>{p.text}</p>
            </div>

            <div className="project-case-highlights">
              <p className="tag">KEY DETAILS</p>
              <ul>
                {(projectHighlights[p.name] || []).map((detail, detailIndex) => (
                  <li key={`${p.name}-${detailIndex}`}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="project-case-technologies">
            <p className="tag">TECHNOLOGIES</p>
            <div className="project-tech-list">
              {p.stack.split(",").map(technology => (
                <span className="project-tech-item" key={technology.trim()}>
                  {technology.trim()}
                </span>
              ))}
            </div>
          </div>

          <div className="project-case-actions">
            {p.live && (
              <Out className="btn" href={p.live}>
                Visit Live Project
              </Out>
            )}
            <Out className="btn line project-code-link" href={p.repo}>
              <SocialIcon name="github" />
              View Source Code
            </Out>
          </div>
        </article>
      ))}
    </div>
  </section>
</>;const Rows = ({ rows }: { rows: [string,string,string?][] }) => <div className="rows">{rows.map(([a,b,url]) => <div className="row rv" key={a}><h3>{a}</h3><span>{b}</span>{url && <Out className="pill" href={url}>Verify</Out>}</div>)}</div>;
const Skills = () => <>
  <Hero
    tag="Skills and certifications"
    title="The tools I work with."
    text="What I use across my projects, and the courses I have completed."
    image="/images/skills-certifications-visual.png"
  />
  <section className="alt skills-page">
    <div className="wrap sec skills-content">
      <h2 className="skills-section-heading">Skills</h2>
      <div className="grid three skills-grid">
        {skills.map(([a,b]) => (
          <article className="card rv skills-card" key={a}>
            <h3>{a}</h3>
            <p>{b}</p>
          </article>
        ))}
      </div>

      <h2 className="skills-section-heading certifications-heading">Certifications</h2>
      <div className="grid three certifications-grid">
        {certs.map(([a,b,url]) => (
          <article className="card rv certification-card" key={a}>
            <h3>{a}</h3>
            <p>{b}</p>
            {url && <Out className="pill" href={url}>Verify</Out>}
          </article>
        ))}
      </div>
    </div>
  </section>
</>;
const Resume = () => <>
  <Hero
    tag="Personal profile"
    title="More than a list of qualifications."
    text="I'm interested in the thinking behind technology: understanding problems, exploring possibilities, and engineering solutions that work beyond the idea."
    image="/images/asad-yar-portrait.png"
    tall
    portrait
    cta={["Request my resume", `mailto:${email}?subject=Resume%20request`]}
  />

  <section className="alt resume-profile-page">
    <div className="wrap sec">
      <div className="resume-profile-intro rv">
        <p className="tag">A thoughtful approach</p>
        <h2>Good work begins with asking better questions.</h2>
        <p>
          I believe meaningful engineering is about more than choosing a
          technology or writing code. It starts with understanding the
          problem, thinking through the details, and creating something
          purposeful, reliable, and considered.
        </p>
      </div>

      <div className="resume-principles">
        <article className="resume-principle rv">
          <span className="resume-principle-index">01</span>
          <h3>Understand first.</h3>
          <p>
            Take time to understand the challenge before deciding how to
            approach it. Clear thinking leads to better solutions.
          </p>
        </article>

        <article className="resume-principle rv">
          <span className="resume-principle-index">02</span>
          <h3>Build with intention.</h3>
          <p>
            Value thoughtful decisions, attention to detail, and solutions
            designed around real needs rather than unnecessary complexity.
          </p>
        </article>

        <article className="resume-principle rv">
          <span className="resume-principle-index">03</span>
          <h3>Keep improving.</h3>
          <p>
            Stay curious, learn from the process, and treat every challenge
            as an opportunity to develop a stronger way of working.
          </p>
        </article>
      </div>

      <div className="resume-profile-statement rv">
        <div>
          <p className="tag">The bigger picture</p>
          <h2>Technology matters when it makes a difference.</h2>
        </div>
        <p>
          What motivates me is the opportunity to turn ideas into useful
          experiences. I value work that combines thoughtful problem-solving
          with practical execution, and I'm always interested in opportunities
          to learn, contribute, and grow.
        </p>
      </div>

      <div className="resume-profile-contact rv">
        <p className="tag">Resume & opportunities</p>
        <h2>Would you like to know more?</h2>
        <p>
          For a closer look at my background, experience, and qualifications,
          you're welcome to request my resume.
        </p>
        <a className="btn" href={`mailto:${email}?subject=Resume%20request`}>
          Request my resume <span aria-hidden="true">?</span>
        </a>
        <span className="resume-profile-note">Full resume available on request.</span>
      </div>
    </div>
  </section>
</>;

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
  return <section className="wrap hero"><div><p className="tag">Contact</p><h1>Let's start a conversation.</h1><p className="lead">For roles, collaboration or questions about my projects, reach out here.</p><div className="contact-email contact-brand-row">
  <a href={`mailto:${email}`} aria-label="Email Asad"><svg className="contact-brand-icon gmail" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M2 6.5A2.5 2.5 0 0 1 6 4.55L12 9l6-4.45A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1V7.1l-7 5.2-7-5.2V20H4a2 2 0 0 1-2-2z"/><path fill="#4285F4" d="M2 6.5A2.5 2.5 0 0 1 4.5 4H5v16H4a2 2 0 0 1-2-2z"/><path fill="#34A853" d="M19 4h.5A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1z"/></svg><span>{email}</span></a>
  <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg className="contact-brand-icon linkedin" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.8a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.46 2.84-1.46 3.04 0 3.6 2 3.6 4.6V18Z"/></svg><span>LinkedIn</span></a>
  <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><svg className="contact-brand-icon github" viewBox="0 0 24 24" aria-hidden="true"><path fill="#24292F" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg><span>GitHub</span></a>
</div><p>Okara, Pakistan</p></div>
    <form className="card form" onSubmit={send} noValidate>{F('name','Name',<input name="name" autoComplete="name" />)}{F('email','Email',<input name="email" type="email" autoComplete="email" />)}{F('subject','Subject',<select name="subject"><option>General inquiry</option><option>Job opportunity</option><option>Collaboration</option></select>)}{F('message','Message',<textarea name="message" rows={4} />)}<button className="btn">Open email draft</button><p role="status">{note}</p></form></section>;
}
const pages: Record<string, () => JSX.Element> = { home: Home, about: About, projects: Projects, skills: Skills, resume: Resume, contact: Contact };

function App() {
  const get = () => {
    const h = location.hash.slice(1);
    return pages[h] ? h : /^projects\/[a-z0-9-]+$/i.test(h) ? "projects" : "home";
  };
  const [page, setPage] = useState(get); const [open, setOpen] = useState(false);
  const [projectSlug, setProjectSlug] = useState(() => {
    const match = location.hash.slice(1).match(/^projects\/([a-z0-9-]+)$/i);
    return match ? match[1].toLowerCase() : "";
  });
// PROJECT AND SKILLS HERO ENTRANCE ANIMATION V1
useEffect(() => {
  if (page !== "projects" && page !== "skills") return;

  const hero = document.querySelector<HTMLElement>(".hero:not(.tall)");
  if (!hero) return;

  const targets = Array.from(
    hero.querySelectorAll<HTMLElement>(
      "div > .tag, div > h1, div > .lead, div > .btn, img.img"
    )
  );

  targets.forEach((item, index) => {
    const isImage = item.matches("img.img");

    item.classList.add(
      "page-hero-entrance",
      isImage ? "page-hero-entrance-image" : "page-hero-entrance-copy"
    );

    item.style.setProperty(
      "--page-hero-delay",
      isImage ? "180ms" : `${index * 85}ms`
    );
  });

  const showAll = () => {
    targets.forEach((item) => item.classList.add("is-visible"));
  };

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    showAll();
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
      threshold: 0.08,
      rootMargin: "0px 0px -45px 0px"
    }
  );

  targets.forEach((item) => observer.observe(item));

  return () => observer.disconnect();
}, [page]);

  useEffect(() => {
    const f = () => {
      const hash = location.hash.slice(1);
      setOpen(false);

      const behavior: ScrollBehavior = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth";

      const projectMatch = hash.match(/^projects\/([a-z0-9-]+)$/i);

      if (projectMatch) {
        setProjectSlug(projectMatch[1].toLowerCase());
        setPage("projects");
        return;
      }

      setProjectSlug("");

      // Hashes that are not page routes are in-page section anchors.
      if (hash && !pages[hash]) {
        const scrollToTarget = () => {
          const target = document.getElementById(hash);

          if (target) {
            target.scrollIntoView({
              behavior,
              block: "start"
            });
          } else {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
        };

        if (document.getElementById(hash)) {
          requestAnimationFrame(scrollToTarget);
        } else {
          // Return to Home first if the target belongs to another page.
          setPage("home");
          requestAnimationFrame(() => {
            requestAnimationFrame(scrollToTarget);
          });
        }

        return;
      }

      // Normal page navigation continues to start at the top.
      setPage(get());
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    if (page !== "projects" || !projectSlug) return;

    const targetId = `project-${projectSlug}`;
    const behavior: ScrollBehavior = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches ? "auto" : "smooth";

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior,
        block: "start"
      });
    });
  }, [page, projectSlug]);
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
        section: ".hero",
        items: [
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
        section: ".hero.tall",
        items: [
          { selector: ".tag, h1, .lead, .btn", effect: "motion-rise" }
        ]
      },      {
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

    // About biography: independently reveal each element during scrolling.
    const storyItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".story h2, .story h3, .story p, .story li"
      )
    );

    storyItems.forEach((item, index) => {
      item.classList.add("about-scroll-reveal");
      item.style.setProperty(
        "--about-reveal-delay",
        `${(index % 4) * 55}ms`
      );
    });

        // Projects: observe each text element independently, like About.
    const projectTextItems = page === "projects"
      ? Array.from(
          document.querySelectorAll<HTMLElement>(
            ".project-case-study .project-case-heading h2, .project-case-study .project-case-kind, .project-case-study .project-case-overview .tag, .project-case-study .project-case-overview > p:not(.tag), .project-case-study .project-case-highlights .tag, .project-case-study .project-case-highlights li, .project-case-study .project-case-technologies > .tag"
          )
        )
      : [];

    projectTextItems.forEach((item, index) => {
      item.classList.add("about-scroll-reveal");
      item.style.setProperty(
        "--about-reveal-delay",
        `${(index % 4) * 55}ms`
      );
    });
    // Skills page: reveal the hero, headings, and complete cards on scroll.
    const skillsRevealItems = page === "skills"
      ? Array.from(
          document.querySelectorAll<HTMLElement>(
            ".hero > div > .tag, .hero > div > h1, .hero > div > .lead, .hero > .img, .skills-page .skills-section-heading, .skills-page .skills-card, .skills-page .certification-card"
          )
        )
      : [];

    skillsRevealItems.forEach((item, index) => {
      item.classList.add("skills-scroll-reveal");
      item.style.setProperty(
        "--skills-reveal-delay",
        `${(index % 4) * 55}ms`
      );
    });
const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      observedSections.forEach((section) => {
        section.classList.add("is-visible");
      });

      storyItems.forEach((item) => {
        item.classList.add("is-visible");
      });

      projectTextItems.forEach((item) => {
        item.classList.add("is-visible");
      });
      skillsRevealItems.forEach((item) => {
        item.classList.add("is-visible");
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

    // Each biography element animates only when it enters the viewport.
    const storyRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            storyRevealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -45px 0px"
      }
    );

    storyItems.forEach((item) => {
      storyRevealObserver.observe(item);
    });

    projectTextItems.forEach((item) => {
      storyRevealObserver.observe(item);
    });
    skillsRevealItems.forEach((item) => {
      storyRevealObserver.observe(item);
    });

    return () => {
      observer.disconnect();
      storyRevealObserver.disconnect();
    };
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
      motionRoot.querySelectorAll<HTMLElement>(".home-hero-visual, .about-portrait")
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
    <footer className="dark"><div className="wrap"><div className="grid foot"><div><h3>Asad Yar</h3><p>Full-stack, AI and security software. Based in Okara, Pakistan.</p></div><div><p className="tag">Explore</p>{nav.slice(1,5).map(([id,l]) => <a key={id} href={'#'+id}>{l}</a>)}</div><div>
  <p className="tag">Connect</p>
  <div className="footer-connect-links">
    <a className="footer-connect-link" href="#contact">Contact</a>
    <a className="footer-connect-link" href={`mailto:${email}`}>
      <svg className="footer-connect-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#EA4335" d="M2 6.5A2.5 2.5 0 0 1 6 4.55L12 9l6-4.45A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1V7.1l-7 5.2-7-5.2V20H4a2 2 0 0 1-2-2z"/>
        <path fill="#4285F4" d="M2 6.5A2.5 2.5 0 0 1 4.5 4H5v16H4a2 2 0 0 1-2-2z"/>
        <path fill="#34A853" d="M19 4h.5A2.5 2.5 0 0 1 22 6.5V18a2 2 0 0 1-2 2h-1z"/>
      </svg>
      Gmail
    </a>
    <a className="footer-connect-link" href={linkedin} target="_blank" rel="noreferrer">
      <svg className="footer-connect-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#0A66C2" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.8a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.46 2.84-1.46 3.04 0 3.6 2 3.6 4.6V18Z"/>
      </svg>
      LinkedIn
    </a>
  </div>
</div><div><p className="tag">Say hello</p><a className="btn light" href={`mailto:${email}`}>Email me</a></div></div><div className="base"><span>© 2026 Asad Yar. All rights reserved.</span><SocialLinks className="footer-base-socials" /></div></div></footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);
