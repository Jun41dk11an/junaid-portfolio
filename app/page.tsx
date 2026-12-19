
"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

const nav = [
  ["ABOUT", "#about"],
  ["PROJECTS", "#projects"],
  ["SKILLS", "#skills"],
  ["CONTACT", "#contact"],
];

const projects = [
  {
    number: "01",
    category: "FULL-STACK DEVELOPMENT",
    name: "The Royal Wardrobe",
    description:
      "An India-focused fashion e-commerce platform with authentication, shopping cart, wishlist, order management and Razorpay payment integration.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Razorpay"],
    theme: "royal",
    symbol: "TRW",
    subtitle: "WHERE FASHION MEETS ROYALTY",
    features: [
      "User authentication",
      "Shopping cart and wishlist",
      "Order management",
      "Payment integration",
    ],
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    name: "Loan Prediction",
    description:
      "A machine-learning project exploring loan approval prediction using data preprocessing, a Scikit-learn pipeline and a Random Forest classifier.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Random Forest"],
    theme: "machine",
    symbol: "AI",
    subtitle: "DATA INTO DECISIONS",
    features: [
      "Data preprocessing",
      "Feature handling",
      "ML pipeline",
      "Random Forest model",
    ],
  },
];

const skills = [
  ["Python", "PROGRAMMING", "LEARNING"],
  ["Java", "PROGRAMMING", "INTERMEDIATE"],
  ["JavaScript", "DEVELOPMENT", "DEVELOPING"],
  ["TypeScript", "DEVELOPMENT", "LEARNING"],
  ["Next.js", "DEVELOPMENT", "DEVELOPING"],
  ["React", "DEVELOPMENT", "LEARNING"],
  ["Supabase", "BACKEND", "DEVELOPING"],
  ["SQL", "DATABASE", "LEARNING"],
  ["Pandas", "DATA SCIENCE", "LEARNING"],
  ["Scikit-learn", "MACHINE LEARNING", "LEARNING"],
  ["Git & GitHub", "TOOLS", "LEARNING"],
  ["Tailwind CSS", "DEVELOPMENT", "LEARNING"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}


function ProjectArtwork({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const isRoyal = project.theme === "royal";

  return (
    <div className={`case-art ${isRoyal ? "case-art-royal" : "case-art-machine"}`}>
      <div className="case-art-top">
        <span>{project.category}</span>
        <span>PROJECT / {project.number}</span>
      </div>

      {isRoyal ? (
        <div className="royal-visual">
          <div className="royal-orbit royal-orbit-one" />
          <div className="royal-orbit royal-orbit-two" />
          <div className="royal-emblem">R</div>
          <div className="royal-caption">
            <span>THE ROYAL WARDROBE</span>
            <strong>Elegance<br />in every detail.</strong>
            <small>WHERE FASHION MEETS ROYALTY</small>
          </div>
          <div className="royal-index">EST. 2026</div>
        </div>
      ) : (
        <div className="machine-visual">
          <div className="machine-grid" />
          <div className="machine-orbit machine-orbit-one" />
          <div className="machine-orbit machine-orbit-two" />
          <div className="machine-core">
            <span>ML</span>
          </div>
          <div className="machine-node node-one">DATA</div>
          <div className="machine-node node-two">MODEL</div>
          <div className="machine-node node-three">OUTPUT</div>
          <div className="machine-caption">
            <span>INTELLIGENCE / 02</span>
            <strong>DATA INTO<br />DECISIONS.</strong>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article className={`case-study ${project.theme === "royal" ? "case-study-royal" : "case-study-machine"}`}>
      <ProjectArtwork project={project} />

      <div className="case-content">
        <div className="case-content-top">
          <span className="case-number">{project.number} / 02</span>
          <span className="case-category">{project.category}</span>
        </div>

        <h3>{project.name}</h3>
        <p className="case-description">{project.description}</p>

        <div className="case-features">
          {project.features.map((feature) => (
            <span key={feature}>
              <span className="feature-dot" />
              {feature}
            </span>
          ))}
        </div>

        <div className="case-bottom">
          <div className="case-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <span className="case-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="background-glow glow-left" />
      <div className="background-glow glow-right" />

      <header className="navbar">
        <a href="#home" className="logo">
          JUNAID<span>.</span>
        </a>

        <nav className="nav-links">
          {nav.map(([label, href]) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-cta">
          LET'S CONNECT <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {nav.map(([label, href]) => (
                <a
                  href={href}
                  key={label}
                  onClick={() => setMenuOpen(false)}
                >
                  {label} <span>↗</span>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

     
      {/* CINEMATIC HERO */}
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-vignette" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-ring ring-outer" />
          <div className="hero-ring ring-middle" />
          <div className="hero-ring ring-inner" />
          <div className="hero-core">
            <span>JK</span>
          </div>
          <div className="hero-visual-label">INFINITE POTENTIAL</div>
          <div className="hero-visual-number">001</div>
        </div>

        <div className="hero-inner">
          <div className="hero-intro hero-reveal">
            <Eyebrow>THE MIND BEHIND THE MACHINE</Eyebrow>
            <span className="hero-year">PORTFOLIO / 2026</span>
          </div>

          <div className="hero-name hero-reveal">
            <span className="hero-pretitle">HELLO, WORLD. I'M</span>
            <h1>
              JUNAID
              <br />
              <span>KHAN</span><b>.</b>
            </h1>
            <div className="hero-name-caption">
              <span>COMPUTER SCIENCE</span>
              <span>ARTIFICIAL INTELLIGENCE</span>
              <span>CREATIVE DEVELOPMENT</span>
            </div>
          </div>

          <div className="hero-description hero-reveal">
            <div className="hero-copy">
              <span className="hero-copy-label">BEYOND THE ORDINARY.</span>
              <h2>
                Beyond limits<span>.</span>
              </h2>
              <p>
                Computer Science and AI/ML student. Developer by curiosity.
                Building ideas into experiences through code, intelligence
                and creativity.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  EXPLORE MY WORK <span>↗</span>
                </a>
                <a href="#about" className="text-button">
                  DISCOVER MY JOURNEY <span>↓</span>
                </a>
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-status">
                <span className="status-indicator" />
                CURRENTLY EXPLORING
              </div>
              <strong>AI / ML / SOFTWARE</strong>
              <div className="hero-side-divider" />
              <span className="hero-motto">SHADOW × LIMITLESS</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGN × DEVELOPMENT × INTELLIGENCE</span>
          <a href="#about">SCROLL TO DISCOVER ↓</a>
          <span>INDIA · 2026</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="marquee-group" key={index}>
              <span>BUILD</span><i>✳</i>
              <span>LEARN</span><i>✳</i>
              <span>CREATE</span><i>✳</i>
              <span>EVOLVE</span><i>✳</i>
            </div>
          ))}
        </div>
      </div>

     
{/* ABOUT */}
<section className="section about-section" id="about">
  <div className="section-heading">
    <span className="section-kicker">04 — BEHIND THE CODE</span>
    <span className="section-heading-line" />
    <span className="section-heading-note">A LITTLE ABOUT ME</span>
  </div>

  <div className="about-layout">
    <div className="about-main">
      <span className="eyebrow">THE PERSON BEHIND THE PROJECTS</span>

      <h2>
        Not just writing
        <br />
        code. <span>Building</span>
        <br />
        possibilities.
      </h2>

      <div className="about-copy">
        <p>
          I'm a Computer Science student specialising in Artificial
          Intelligence and Machine Learning, with a growing interest
          in building meaningful software and exploring intelligent systems.
        </p>

        <p>
          I enjoy turning ideas into working applications, experimenting
          with new technologies and understanding how things work beneath
          the surface. From full-stack development to machine learning,
          every project gives me an opportunity to learn something new.
        </p>

        <p>
          I'm still learning, still experimenting and constantly improving.
          My goal is to develop strong technical foundations and create
          solutions that are useful beyond just the screen.
        </p>
      </div>

      <div className="about-signature">
        <span>CURIOUS BY NATURE. BUILT THROUGH PRACTICE.</span>
        <span>— JUNAID KHAN</span>
      </div>
    </div>

    <div className="about-panel">
      <div className="about-panel-top">
        <span>PERSONAL PROFILE</span>
        <span>JK / 001</span>
      </div>

      <div className="about-monogram">
        JK<span>.</span>
      </div>

      <div className="about-panel-name">
        <span>HELLO, I'M</span>
        <h3>Junaid Khan</h3>
        <p>Computer Science · AIML</p>
      </div>

      <div className="about-divider" />

      <div className="about-facts">
        <div>
          <span>01 / FOCUS</span>
          <strong>Software Development</strong>
        </div>
        <div>
          <span>02 / EXPLORING</span>
          <strong>Artificial Intelligence</strong>
        </div>
        <div>
          <span>03 / MINDSET</span>
          <strong>Always Learning</strong>
        </div>
      </div>

      <div className="about-panel-bottom">
        <span>DESIGNED BY CURIOSITY</span>
        <span>2026 ©</span>
      </div>
    </div>
  </div>
</section>

      
{/* PROJECTS */}
<section className="section projects-section" id="projects">
  <div className="section-heading">
    <span className="section-kicker">02 — SELECTED WORK</span>
    <span className="section-heading-line" />
    <span className="section-heading-note">BUILDING / LEARNING / CREATING</span>
  </div>

  <div className="projects-intro">
    <div>
      <span className="eyebrow">MY WORK</span>
      <h2>
        Ideas into
        <br />
        <span>reality.</span>
      </h2>
    </div>

    <p>
      A collection of projects where I experiment with technology,
      solve problems and turn concepts into working applications.
    </p>
  </div>

  <div className="case-studies">
    {projects.map((project) => (
      <ProjectCard key={project.number} project={project} />
    ))}
  </div>

  <div className="projects-footer">
    <span>MORE EXPERIMENTS. MORE TO BUILD.</span>
    <span>THE JOURNEY CONTINUES ↗</span>
  </div>
</section>

     
{/* SKILLS */}
<section className="section skills-section" id="skills">
  <div className="section-heading">
    <span className="section-kicker">03 — TECHNICAL ARSENAL</span>
    <span className="section-heading-line" />
    <span className="section-heading-note">TOOLS / LANGUAGES / FRAMEWORKS</span>
  </div>

  <div className="skills-intro">
    <div>
      <span className="eyebrow">WHAT I WORK WITH</span>
      <h2>
        Learning.
        <br />
        <span>Building.</span>
        <br />
        Evolving.
      </h2>
    </div>

    <p>
      My technical toolkit is constantly evolving. I focus on
      strengthening fundamentals while building practical
      projects across software development and machine learning.
    </p>
  </div>

  <div className="skills-dashboard">
    <div className="skills-sidebar">
      <span className="skills-sidebar-label">DEVELOPER PROFILE</span>
      <div className="skills-monogram">JK<span>.</span></div>
      <h3>Technical<br />Overview</h3>
      <p>CSE · Artificial Intelligence & Machine Learning</p>
      <div className="skills-status">
        <span />
        CURRENTLY LEARNING
      </div>
    </div>

    <div className="skills-groups">
      <div className="skill-group">
        <div className="skill-group-heading">
          <span>01</span>
          <h3>Languages</h3>
          <span>FOUNDATIONS</span>
        </div>
        <div className="skill-list">
          {[
            ["Python", "LEARNING"],
            ["Java", "INTERMEDIATE"],
            ["JavaScript", "DEVELOPING"],
            ["TypeScript", "LEARNING"],
            ["SQL", "LEARNING"],
          ].map(([name, level]) => (
            <div className="skill-item" key={name}>
              <span>{name}</span>
              <span>{level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>02</span>
          <h3>Development</h3>
          <span>BUILDING</span>
        </div>
        <div className="skill-list">
          {[
            ["React", "LEARNING"],
            ["Next.js", "DEVELOPING"],
            ["Tailwind CSS", "LEARNING"],
            ["Supabase", "DEVELOPING"],
            ["Git & GitHub", "LEARNING"],
          ].map(([name, level]) => (
            <div className="skill-item" key={name}>
              <span>{name}</span>
              <span>{level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>03</span>
          <h3>AI & Data</h3>
          <span>EXPLORING</span>
        </div>
        <div className="skill-list">
          {[
            ["NumPy", "LEARNING"],
            ["Pandas", "LEARNING"],
            ["Scikit-learn", "LEARNING"],
            ["Machine Learning", "LEARNING"],
          ].map(([name, level]) => (
            <div className="skill-item" key={name}>
              <span>{name}</span>
              <span>{level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>

  <div className="skills-footer">
    <span>ALWAYS A STUDENT OF TECHNOLOGY.</span>
    <span>STATUS: IN PROGRESS ↗</span>
  </div>
</section>


{/* CONTACT */}
<section className="section contact-section" id="contact">
  <div className="section-heading">
    <Eyebrow>04 / THE NEXT CHAPTER</Eyebrow>
    <span>LET'S CONNECT</span>
  </div>

  <div className="contact-main">
    <span className="gold-label">HAVE AN IDEA? LET'S BUILD IT.</span>

    <h2>
      LET'S MAKE
      <br />
      <span>IT MATTER.</span>
    </h2>

    <p>
      Always open to meaningful conversations, learning opportunities
      and interesting ideas. Let's connect.
    </p>

    <div className="contact-links">
      <a href="mailto:junaid.khan.aiml@gmail.com">
        <span>01 / EMAIL</span>
        <strong>Say Hello ↗</strong>
      </a>

      <a
        href="https://github.com/Jun41dk11an"
        target="_blank"
        rel="noreferrer"
      >
        <span>02 / GITHUB</span>
        <strong>Explore my work ↗</strong>
      </a>

      <a
        href="https://www.linkedin.com/in/junaid-khan-24734a38b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        target="_blank"
        rel="noreferrer"
      >
        <span>03 / LINKEDIN</span>
        <strong>Connect with me ↗</strong>
      </a>
    </div>
  </div>
</section>


      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <a className="logo" href="#home">JUNAID<span>.</span></a>
          <span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JUNAID KHAN</span>
          <span>SHADOW × LIMITLESS</span>
        </div>
      </footer>
    </main>
  );
}
