"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  TerminalSquare,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

const projects = [
  {
    number: "01",
    title: "Hotel Ranking Quality Dashboard",
    description:
      "An analytics dashboard exploring booking share by hotel rank, click-through rate, booking conversion, and ranking-variant comparisons using generated sample data.",
    tags: ["Python", "SQL", "Pandas", "Plotly", "Streamlit"],
    href: "https://github.com/poojakalve560/portfolio_pooja/tree/main/projects/hotel-ranking-quality-dashboard",
    tone: "violet",
    icon: Database,
  },
  {
    number: "02",
    title: "Email Spam Detection",
    description:
      "A binary text-classification workflow using TF-IDF and Logistic Regression, with evaluation metrics, a confusion matrix, and threshold exploration.",
    tags: ["Python", "scikit-learn", "Logistic Regression"],
    href: "https://github.com/poojakalve560/portfolio_pooja/tree/main/projects/email-spam-detection",
    tone: "blue",
    icon: TerminalSquare,
  },
  {
    number: "03",
    title: "Document Q&A System",
    description:
      "A Python and Streamlit application for asking questions about uploaded documents and retrieving useful information.",
    tags: ["Python", "Streamlit", "AI"],
    href: "https://github.com/poojakalve560/document-qa-system",
    tone: "pink",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "AI Test Automation Tool",
    description:
      "An interactive Streamlit application with workflow-test logic, input validation, and exception handling.",
    tags: ["Python", "Streamlit", "Automation"],
    href: "https://github.com/poojakalve560/ai-test-automation",
    tone: "violet",
    icon: TerminalSquare,
  },
  {
    number: "05",
    title: "Weather Web Application",
    description:
      "A responsive application using real-time weather APIs, asynchronous JavaScript, and dynamic interface updates.",
    tags: ["JavaScript", "REST API", "HTML", "CSS"],
    href: "https://github.com/poojakalve560/weather-app-using-html-css-js",
    tone: "blue",
    icon: Sparkles,
  },
];

const skillGroups = [
  {
    title: "Programming & Analysis",
    eyebrow: "I work with",
    icon: Code2,
    skills: ["Python", "SQL", "pandas", "NumPy"],
    className: "skill-languages",
  },
  {
    title: "Analytics & Visualization",
    eyebrow: "I present with",
    icon: Layers3,
    skills: ["Streamlit", "Plotly", "EDA", "Data Cleaning"],
    className: "skill-frameworks",
  },
  {
    title: "Machine Learning",
    eyebrow: "I explore with",
    icon: Database,
    skills: ["scikit-learn", "Logistic Regression", "Classification", "Model Evaluation"],
    className: "skill-tools",
  },
  {
    title: "Databases & Tools",
    eyebrow: "I use",
    icon: TerminalSquare,
    skills: ["MySQL", "PostgreSQL", "SQLite", "Git", "Jupyter"],
    className: "skill-concepts",
  },
];

const journey = [
  { label: "Python", year: "The foundation" },
  { label: "SQL", year: "Working with data" },
  { label: "EDA", year: "Finding patterns" },
  { label: "Dashboards", year: "Sharing insights" },
  { label: "Machine Learning", year: "Building models" },
  { label: "Data Science", year: "The next step" },
];

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <span>p</span>
      <i />
    </span>
  );
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const saved = window.localStorage.getItem("pooja-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    window.localStorage.setItem("pooja-theme", dark ? "dark" : "light");
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <motion.div className="progress-bar" style={{ scaleX }} />
      <nav className="nav-shell" aria-label="Main navigation">
        <a href="#top" className="brand" onClick={closeMenu}>
          <LogoMark />
          <span>Pooja Kalve</span>
        </a>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {["About", "Skills", "Work", "Journey", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="nav-hello" href="mailto:poojakalve213@gmail.com">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span />
            Open to entry-level Data Analyst & Junior Data Science roles
          </motion.div>
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
          >
            Hello, I&apos;m Pooja <span className="wave">👋</span>
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
          >
            I turn data into
            <br />
            <em>clear insights.</em>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.65 }}
          >
            Aspiring Data Analyst with an MCA background. I use Python, SQL, data analysis,
            and machine-learning fundamentals to explore data and build clear, interactive dashboards.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.6 }}
          >
            <a href="#work" className="button button-primary">
              Explore my work <ArrowDown size={17} />
            </a>
            <a
              href="/Pooja_Kalve_Resume.pdf"
              className="button button-secondary"
              download
            >
              <Download size={17} /> Resume
            </a>
          </motion.div>
          <motion.div
            className="social-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <span>Find me online</span>
            <i />
            <a
              href="https://github.com/poojakalve560"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/poojakalve"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
            <a href="mailto:poojakalve213@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-wrap">
            <Image
              src="/pooja-hero.png"
              alt="Editorial illustration of Pooja working on a laptop"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 46vw"
            />
          </div>
          <motion.div
            className="float-card float-python"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>Py</strong>
            <span>Python</span>
          </motion.div>
          <motion.div
            className="float-card float-learning"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={18} />
            <span>Always learning</span>
          </motion.div>
          <div className="tiny-code-card">
            <span />
            <span />
            <span />
            <code>ideas → impact</code>
          </div>
        </motion.div>
      </section>

      <section className="marquee" aria-label="Core strengths">
        <div>
          <span>Data analysis</span><Sparkles />
          <span>Python &amp; SQL</span><Sparkles />
          <span>Interactive dashboards</span><Sparkles />
          <span>Machine learning</span><Sparkles />
          <span>Data analysis</span><Sparkles />
          <span>Python &amp; SQL</span>
        </div>
      </section>

      <section className="section-shell section-block" id="about">
        <motion.div className="section-heading about-heading" {...fadeUp}>
          <div>
            <p className="eyebrow">A little about me</p>
            <h2>Curious by nature.<br />Analyst by choice.</h2>
          </div>
          <p>
            I&apos;m an aspiring Data Analyst in Indore with a foundation in Python, SQL,
            data analysis, and machine-learning concepts. I enjoy finding patterns,
            understanding business questions, and presenting findings clearly.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.article className="about-story" {...fadeUp}>
            <span className="quote-mark">“</span>
            <p>
              What excites me most is turning raw data into a useful answer—cleaning it,
              finding a pattern, checking what the numbers mean, and sharing the
              result in a dashboard that people can understand.
            </p>
            <div className="signature">
              <LogoMark />
              <div><strong>Pooja</strong><span>Always learning, always building.</span></div>
            </div>
          </motion.article>

          <motion.article className="info-card education-card" {...fadeUp}>
            <div className="info-icon"><GraduationCap /></div>
            <span>Education</span>
            <h3>Master of Computer Applications</h3>
            <p>Sri Satya Sai University · 2022–2024</p>
            <div className="education-divider" />
            <h4>Bachelor of Science</h4>
            <p>Barkatullah University · 2019–2022</p>
          </motion.article>

          <motion.article className="info-card location-card" {...fadeUp}>
            <div className="map-art"><span /><i /><b /></div>
            <div className="info-icon"><MapPin /></div>
            <span>Based in</span>
            <h3>Indore, Madhya Pradesh</h3>
            <p>India · English &amp; Hindi</p>
          </motion.article>

          <motion.article className="info-card passion-card" {...fadeUp}>
            <div className="info-icon"><Heart /></div>
            <span>What drives me</span>
            <h3>Progress over perfection.</h3>
            <p>Learning in public, building with intention, and staying curious.</p>
          </motion.article>
        </div>
      </section>

      <section className="skills-section section-block" id="skills">
        <div className="section-shell">
          <motion.div className="section-heading centered" {...fadeUp}>
            <p className="eyebrow">My toolkit</p>
            <h2>Technologies I use to<br /><em>bring ideas to life.</em></h2>
          </motion.div>
          <div className="skills-grid">
            {skillGroups.map(({ title, eyebrow, icon: Icon, skills, className }, index) => (
              <motion.article
                className={`skill-card ${className}`}
                key={title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.06 }}
              >
                <div className="skill-top">
                  <div className="skill-icon"><Icon /></div>
                  <span>{eyebrow}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-pills">
                  {skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell section-block work-section" id="work">
        <motion.div className="section-heading work-heading" {...fadeUp}>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Data projects built with<br /><em>purpose &amp; curiosity.</em></h2>
          </div>
          <a href="https://github.com/poojakalve560" target="_blank" rel="noreferrer">
            See all on GitHub <ArrowUpRight size={17} />
          </a>
        </motion.div>
        <div className="projects-list">
          {projects.map(({ number, title, description, tags, href, tone, icon: Icon }, index) => (
            <motion.a
              className={`project-card project-${tone}`}
              href={href}
              target="_blank"
              rel="noreferrer"
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
            >
              <div className="project-number">{number}</div>
              <div className="project-visual">
                <div className="project-window">
                  <span /><span /><span />
                  <Icon />
                  <div><i /><i /><i /></div>
                </div>
              </div>
              <div className="project-copy">
                <div>
                  <h3>{title}</h3>
                  <ExternalLink size={20} />
                </div>
                <p>{description}</p>
                <div className="tag-row">
                  {tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="journey-section section-block" id="journey">
        <div className="section-shell">
          <motion.div className="section-heading journey-heading" {...fadeUp}>
            <div>
              <p className="eyebrow">The journey so far</p>
              <h2>Every project adds<br />a new piece.</h2>
            </div>
            <p>
              I&apos;ve been building academic and personal projects, strengthening my
              Python and SQL skills, and learning how to turn analysis into useful insights.
            </p>
          </motion.div>
          <motion.div className="journey-track" {...fadeUp}>
            {journey.map((item, index) => (
              <div className="journey-step" key={item.label}>
                <div className={`journey-dot ${index === journey.length - 1 ? "future" : ""}`}>
                  {index < journey.length - 1 ? <Check size={15} /> : <Sparkles size={15} />}
                </div>
                <strong>{item.label}</strong>
                <span>{item.year}</span>
                {index < journey.length - 1 && <ChevronRight className="journey-arrow" />}
              </div>
            ))}
          </motion.div>

          <div className="experience-certs">
            <motion.article className="experience-card" {...fadeUp}>
              <div className="card-label"><BriefcaseBusiness size={18} /> Learning &amp; Projects</div>
              <div className="experience-row">
                <div><span>2023 — Present</span><i /></div>
                <div>
                  <h3>Independent Learning &amp; Portfolio Projects</h3>
                  <p>Personal Projects &amp; Skill Development</p>
                  <ul>
                    <li>Analyzing structured and text-based sample datasets with Python and SQL</li>
                    <li>Building interactive dashboards and testing machine-learning workflows</li>
                    <li>Documenting projects and using GitHub for version control</li>
                  </ul>
                </div>
              </div>
            </motion.article>
            <motion.article className="cert-card" {...fadeUp}>
              <div className="card-label"><Award size={18} /> Certifications</div>
              {[
                "Python Programming",
                "Web Development Training",
                "React.js Fundamentals",
              ].map((cert, index) => (
                <div className="cert-row" key={cert}>
                  <span>0{index + 1}</span>
                  <strong>{cert}</strong>
                  <Award size={18} />
                </div>
              ))}
            </motion.article>
          </div>
        </div>
      </section>

      <section className="section-shell contact-section section-block" id="contact">
        <motion.div className="contact-card" {...fadeUp}>
          <div className="contact-orbit orbit-one" />
          <div className="contact-orbit orbit-two" />
          <div className="contact-content">
            <p className="eyebrow">Have an opportunity or an idea?</p>
            <h2>Let&apos;s build something<br /><em>meaningful together.</em></h2>
            <p>
              I&apos;m currently open to entry-level Data Analyst and Junior Data Science roles,
              collaborations, and conversations about data and technology.
            </p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:poojakalve213@gmail.com">
                <Send size={17} /> Say hello
              </a>
              <a className="text-link" href="/Pooja_Kalve_Resume.pdf" download>
                Download resume <Download size={16} />
              </a>
            </div>
          </div>
          <div className="contact-details">
            <a href="mailto:poojakalve213@gmail.com"><Mail /><span>Email<strong>poojakalve213@gmail.com</strong></span></a>
            <a href="tel:+919522081791"><Phone /><span>Phone<strong>+91 95220 81791</strong></span></a>
            <a href="https://www.linkedin.com/in/poojakalve" target="_blank" rel="noreferrer"><Linkedin /><span>LinkedIn<strong>/in/poojakalve</strong></span></a>
            <a href="https://github.com/poojakalve560" target="_blank" rel="noreferrer"><Github /><span>GitHub<strong>@poojakalve560</strong></span></a>
          </div>
        </motion.div>
      </section>

      <footer className="section-shell footer">
        <a href="#top" className="brand"><LogoMark /><span>Pooja Kalve</span></a>
        <p>Designed &amp; built with <Heart size={14} fill="currentColor" /> and curiosity.</p>
        <div>
          <a href="https://github.com/poojakalve560" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/poojakalve" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
