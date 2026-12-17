import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Plus,
  X,
} from "lucide-react";
import {
  CERTIFICATIONS,
  IMPACT_METRICS,
  NAV_ITEMS,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  TIMELINE,
  TOOL_STRIP,
  WORKFLOW_STEPS,
} from "./data/portfolio";

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function CertIcon({ kind }: { kind: "cpu" | "award" | "code" | "database" }) {
  if (kind === "cpu") return <Cpu size={18} />;
  if (kind === "code") return <Code2 size={18} />;
  if (kind === "database") return <Database size={18} />;
  return <Award size={18} />;
}

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const targets = document.querySelectorAll(".reveal");
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="site-shell">
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a
          className="wordmark"
          href="#top"
          aria-label={`${PROFILE.fullName} home`}
        >
          {PROFILE.firstName} <span>{PROFILE.lastName}</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Let&apos;s connect <ArrowUpRight size={14} />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero section-pad">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow">
                ML Engineer <i>/</i> AI Systems Builder <i>/</i> Full-Stack
              </p>
            </Reveal>

            <Reveal className="hero-title-wrap">
              <h1>
                I train models.
                <br />
                <em>Then I ship them</em>
                <br />
                to production.
              </h1>
            </Reveal>

            <Reveal className="hero-bottom">
              <p className="hero-intro">{PROFILE.heroIntro}</p>
              <div className="hero-actions">
                <a className="button button-solid" href="#work">
                  Explore my work <ArrowDownRight size={16} />
                </a>
                <a
                  className="button button-line"
                  href={PROFILE.resume}
                  download
                >
                  Resume PDF <Download size={15} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className="hero-portrait-wrap">
            <div className="portrait-frame frame-one" />
            <div className="portrait-frame frame-two" />
            {hasPhoto ? (
              <img
                className="hero-portrait"
                src="/portrait.jpg"
                alt={`Portrait of ${PROFILE.fullName}`}
                onError={() => setHasPhoto(false)}
              />
            ) : (
              <div className="hero-portrait-fallback" aria-hidden="true">
                <div className="portrait-monogram">
                  <strong>
                    N<em>C</em>
                  </strong>
                  <span>Delhi, India · 28.61°N</span>
                </div>
              </div>
            )}
            <div className="portrait-caption">
              <span>{PROFILE.fullName}</span>
              <span>{PROFILE.captionRole}</span>
            </div>
          </Reveal>

          <div className="scroll-note">
            <span className="scroll-line" /> Scroll to explore
          </div>
        </section>

        {/* 01 About */}
        <section id="about" className="about section-pad section-dark">
          <div className="section-kicker">
            <span>01</span>
            <span>ABOUT / PHILOSOPHY</span>
          </div>

          <div className="about-grid">
            <Reveal>
              <h2>
                Built from
                <br />
                <em>the data up.</em>
              </h2>
            </Reveal>

            <Reveal className="about-body">
              <p className="lead-copy">
                B.Tech CSE student at MAIT (GGSIPU) specializing in Machine
                Learning, real-time inference systems, MLOps, and modern
                full-stack engineering.
              </p>
              <p>
                My work connects every layer of intelligent software — from
                handling 577:1 class imbalance in sub-3ms fraud scoring APIs and
                orchestrating Airflow + dbt Medallion pipelines to shipping
                autonomous Playwright &amp; Gemini agents.
              </p>
              <p>
                Across backend internships at Paytm and NTPC, I&apos;ve
                optimized production REST APIs, debugged live workflows, and
                validated large-scale SQL reporting systems.
              </p>

              <div className="quote">
                <span>“</span>
                <p>
                  Resilient systems handle complex data, high concurrency, and
                  strict production SLAs without compromise.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 02 Architecture Spotlight (Warm Cream) */}
        <section id="systems" className="retaily section-pad">
          <div className="section-kicker">
            <span>02</span>
            <span>CORE ARCHITECTURE</span>
          </div>

          <div className="retaily-head">
            <Reveal>
              <h2>
                Systems<span>.</span>AI
              </h2>
            </Reveal>
            <Reveal>
              <p className="retaily-subtitle">
                From raw ingestion to
                <br />
                sub-3ms inference.
              </p>
            </Reveal>
          </div>

          <div className="retaily-grid">
            <Reveal className="retaily-copy">
              <p>
                Modern AI products fail when modeling, data pipelines, backend
                serving, and user interfaces live in disconnected silos.
              </p>
              <p>
                I architect cohesive end-to-end systems — combining Airflow and
                dbt data layers, MLflow-tracked XGBoost models, FastAPI serving
                endpoints, Gemini voice/browser agents, and Next.js interfaces.
              </p>
              <p className="founder-note">
                Whether it&apos;s scoring payment fraud in under 3 milliseconds or
                orchestrating real-time conversational AI, every layer is built
                to ship cleanly.
              </p>
              <a className="text-link" href="#work">
                Explore shipped systems <ArrowUpRight size={16} />
              </a>
            </Reveal>

            <Reveal className="system-map">
              <div className="map-orbit orbit-one" />
              <div className="map-orbit orbit-two" />
              <div className="map-item item-sales">FastAPI</div>
              <div className="map-item item-finance">XGBoost</div>
              <div className="map-item item-marketing">Airflow · dbt</div>
              <div className="map-item item-people">Next.js</div>
              <div className="map-item item-ops">Databricks</div>
              <div className="map-center">
                <span>Nitin</span>
                <b>.ML</b>
                <small>END-TO-END STACK</small>
              </div>
              <div className="map-ai">Gemini AI</div>
            </Reveal>
          </div>
        </section>

        {/* 03 Experience & Education */}
        <section id="experience" className="experience section-pad section-dark">
          <div className="section-kicker">
            <span>03</span>
            <span>EXPERIENCE &amp; EDUCATION</span>
          </div>

          <Reveal>
            <h2 className="section-title">
              The chapters
              <br />
              <em>so far.</em>
            </h2>
          </Reveal>

          <div className="timeline">
            {TIMELINE.map((item) => (
              <Reveal
                key={`${item.company}-${item.date}`}
                className="timeline-row"
              >
                <div className="timeline-number">{item.number}</div>
                <div className="timeline-company">
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <div className="timeline-meta">
                  <p>{item.date}</p>
                  <span>{item.place}</span>
                </div>
                <div className="timeline-detail">
                  <p>{item.detail}</p>
                  {item.bullets && (
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 04 Certifications & Credentials (Warm Cream) */}
        <section id="credentials" className="speaking section-pad">
          <div className="section-kicker">
            <span>04</span>
            <span>CERTIFICATIONS / CREDENTIALS</span>
          </div>

          <div className="speaking-head">
            <Reveal>
              <h2 className="section-title">
                Continuous
                <br />
                <em>learning.</em>
              </h2>
            </Reveal>

            <Reveal className="speaking-intro">
              <p className="lead-copy">
                Continuous learning across autonomous AI agents, algorithms, UX
                systems, and backend engineering.
              </p>
              <p>
                Alongside building production projects and maintaining an{" "}
                <strong>8.0 CGPA</strong> at Maharaja Agrasen Institute of
                Technology, I regularly complete simulations, technical
                bootcamps, and design hackathons.
              </p>
              <p>
                From <strong>University of Helsinki&apos;s Ethics of AI</strong>{" "}
                and <strong>Forage&apos;s Autonomous Agent simulation</strong> to{" "}
                <strong>AlgoUniversity&apos;s DP Camp</strong> and{" "}
                <strong>CBS Codefest 2.0</strong>, each credential sharpens how
                I design and ship software.
              </p>
            </Reveal>
          </div>

          <div className="speaking-credentials">
            <Reveal className="speaking-credential">
              <Award size={20} />
              <div>
                <strong>8.0 CGPA</strong>
                <span>B.Tech CSE · MAIT, GGSIPU</span>
              </div>
            </Reveal>
            <Reveal className="speaking-credential">
              <Database size={20} />
              <div>
                <strong>2 Internships</strong>
                <span>Paytm &amp; NTPC Backend</span>
              </div>
            </Reveal>
            <Reveal className="speaking-credential">
              <Cpu size={20} />
              <div>
                <strong>8+ Systems</strong>
                <span>ML · GenAI · Data · Full-Stack</span>
              </div>
            </Reveal>
          </div>

          <div className="speaking-list">
            {CERTIFICATIONS.map((cert) => (
              <Reveal key={cert.number} className="speaking-row">
                <span className="speaking-number">{cert.number}</span>
                <div className="speaking-icon">
                  <CertIcon kind={cert.icon} />
                </div>
                <div className="speaking-content">
                  <h3>{cert.title}</h3>
                  <span className="speaking-role">
                    {cert.issuer} · {cert.date}
                  </span>
                  <span className="speaking-tags">{cert.tags}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 05 Engineering Impact (Warm Cream) */}
        <section className="impact section-pad">
          <div className="section-kicker">
            <span>05</span>
            <span>ENGINEERING IMPACT</span>
          </div>

          <Reveal className="impact-hero">
            <div className="impact-number">
              <span>&lt;</span> 3ms
            </div>
            <p>REAL-TIME INFERENCE LATENCY</p>
            <small>
              Served payment card fraud risk decisions in under 3 milliseconds
              with cost-sensitive XGBoost, reaching 0.8424 PR-AUC (+5.22% over
              baseline) and 93.44% precision on a 577:1 imbalanced dataset —
              blocking only 4 false positives across 42k+ charges.
            </small>
          </Reveal>

          <div className="metric-grid">
            {IMPACT_METRICS.map(([label, value]) => (
              <Reveal key={label} className="metric">
                <span>{label}</span>
                <strong>{value}</strong>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 06 Selected Work */}
        <section id="work" className="work section-pad section-dark">
          <div className="section-kicker">
            <span>06</span>
            <span>SELECTED WORK</span>
          </div>

          <Reveal>
            <h2 className="section-title">
              Systems I&apos;ve
              <br />
              <em>engineered.</em>
            </h2>
          </Reveal>

          <div className="project-list">
            {PROJECTS.map((project) => (
              <Reveal key={project.number} className="project-row">
                <span className="project-number">{project.number}</span>
                <div className="project-title-wrap">
                  <h3>{project.title}</h3>
                  <span className="project-tags">{project.tags}</span>
                </div>
                <p>{project.description}</p>
                <div className="project-links">
                  <a
                    className="project-link-pill"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={13} /> Code
                  </a>
                  {project.live ? (
                    <a
                      className="project-link-pill is-primary"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="project-link-pill">
                      {project.liveLabel ?? "System"}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 07 How I Build */}
        <section className="how section-pad">
          <div className="section-kicker">
            <span>07</span>
            <span>AI + ENGINEERING</span>
          </div>

          <div className="how-grid">
            <Reveal>
              <h2>
                How I
                <br />
                <em>build.</em>
              </h2>
            </Reveal>

            <Reveal className="how-copy">
              <p className="lead-copy">
                Every project follows a disciplined path from clean data to
                measurable production behavior.
              </p>
              <p>
                I pair strict ML validation — leak-free splits, RobustScaler,
                MLflow experiment tracking, and Pytest suites — with fast
                serving layers in FastAPI, orchestrated Airflow/dbt data flows,
                and responsive TypeScript/Next.js frontends.
              </p>

              <div className="workflow">
                {WORKFLOW_STEPS.map((step, index) => (
                  <div key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {step}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="tool-strip">
            {TOOL_STRIP.map((tool) => (
              <span key={tool}>
                <Check size={13} />
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* 08 The Toolkit */}
        <section className="stack section-pad section-dark">
          <div className="section-kicker">
            <span>08</span>
            <span>THE TOOLKIT</span>
          </div>

          <div className="stack-grid">
            <Reveal>
              <h2>
                Tools for
                <br />
                <em>the work.</em>
              </h2>
            </Reveal>

            <div className="stack-list">
              {STACK_GROUPS.map(([category, tools]) => (
                <Reveal key={category} className="stack-row">
                  <span>{category}</span>
                  <p>{tools}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 09 Principles */}
        <section className="principles section-pad">
          <div className="section-kicker">
            <span>09</span>
            <span>THINKING / PRINCIPLES</span>
          </div>

          <Reveal>
            <h2 className="section-title">
              Things I believe
              <br />
              <em>about building.</em>
            </h2>
          </Reveal>

          <div className="principle-list">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle} className="principle">
                <span>0{index + 1}</span>
                <p>{principle}</p>
                <Plus size={18} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Closing Manifesto */}
        <section className="founder section-pad section-dark">
          <Reveal className="founder-inner">
            <p className="eyebrow">
              DATA PIPELINES <i>→</i> ML INFERENCE <i>→</i> FULL-STACK
            </p>
            <h2>
              From raw data
              <br />
              <em>to live inference.</em>
            </h2>
            <p className="founder-statement">
              Data engineering taught me how pipelines scale.
              <br />
              Machine learning taught me how models reason.
              <br />
              Full-stack engineering lets me put both in users&apos; hands.
            </p>
            <div className="founder-role">
              <span>{PROFILE.location} · {PROFILE.availability}</span>
              <strong>B.Tech CSE · MAIT (GGSIPU)</strong>
            </div>
            <div className="founder-actions">
              <a className="button button-solid" href={PROFILE.resume} download>
                Download resume <Download size={15} />
              </a>
              <a className="button button-line" href="#contact">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* 10 Contact Footer */}
      <footer id="contact" className="footer section-pad">
        <div className="section-kicker">
          <span>10</span>
          <span>CONTACT</span>
        </div>

        <Reveal>
          <h2>
            Have a role
            <br />
            <em>worth building for?</em>
          </h2>
          <p className="footer-talk">Let&apos;s talk.</p>
          <div className="footer-meta">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <span>{PROFILE.location}</span>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <span>© 2026 {PROFILE.fullName}</span>
          <div className="social-links">
            <a href={`mailto:${PROFILE.email}`}>
              <Mail size={16} /> Email
            </a>
            <a href={PROFILE.phoneHref}>
              <Phone size={16} /> Phone
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <a href={PROFILE.resume} download>
              <Download size={16} /> Resume
            </a>
          </div>
          <a className="back-top" href="#top">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
