/**
 * Portfolio content lives here so it can be updated in one place.
 *
 * NOTE: Email, social handles, project links, and experience placeholders are
 * intentionally generic. Replace them with verified personal details before
 * publishing. See README.md for the customization checklist.
 */

export const profile = {
  name: "Venkata Chandu Marasu",
  shortName: "Venkata Chandu",
  role: "Full Stack Developer | AI/ML Enthusiast",
  roleShort: "Full Stack Developer · AI/ML",
  photo: "",
  email: "hello@venkatachandu.dev",
  github: "https://github.com/venkatachandu",
  githubHandle: "@venkatachandu",
  linkedin: "https://www.linkedin.com/in/venkatachandu",
  linkedinHandle: "in/venkatachandu",
  availability: "Open to opportunities",
};

export const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Journey", href: "#journey", id: "journey" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const skillFilters = ["All", "Languages", "Frontend", "Backend", "Data & AI", "Tools"];

export const skills = [
  {
    name: "Python",
    category: "Languages",
    icon: "python",
    accent: "#ffd84d",
    blurb: "Scripting, automation & ML foundations.",
  },
  {
    name: "C++",
    category: "Languages",
    icon: "cpp",
    accent: "#8aa8ff",
    blurb: "Data structures & algorithmic thinking.",
  },
  {
    name: "JavaScript",
    category: "Languages",
    icon: "javascript",
    accent: "#f5df4d",
    blurb: "Interactive, modern web experiences.",
  },
  {
    name: "React.js",
    category: "Frontend",
    icon: "react",
    accent: "#7ee7d2",
    blurb: "Component-driven product interfaces.",
  },
  {
    name: "HTML5",
    category: "Frontend",
    icon: "html",
    accent: "#ff9b73",
    blurb: "Semantic, accessible structure.",
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: "css",
    accent: "#7fb2ff",
    blurb: "Layout, motion & visual systems.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: "node",
    accent: "#9ed96a",
    blurb: "Scalable server-side JavaScript.",
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: "express",
    accent: "#c4ccc0",
    blurb: "Lean APIs & backend routing.",
  },
  {
    name: "SQL",
    category: "Data & AI",
    icon: "sql",
    accent: "#b9a3ff",
    blurb: "Relational data & thoughtful schemas.",
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    icon: "git",
    accent: "#ffb48a",
    blurb: "Version control & collaboration.",
  },
  {
    name: "AI/ML",
    category: "Data & AI",
    icon: "ai",
    accent: "#c9ff4d",
    blurb: "Applied models & intelligent workflows.",
  },
  {
    name: "REST APIs",
    category: "Backend",
    icon: "api",
    accent: "#ffa3cd",
    blurb: "Clean contracts between systems.",
  },
];

export const projects = [
  {
    id: "cortex",
    index: "01",
    title: "Cortex",
    category: "AI knowledge workspace",
    description:
      "A concept workspace that turns scattered research into a connected knowledge base — semantic search, source-aware summaries, and a calm interface for thinking clearly.",
    tech: ["React", "Node.js", "Python", "PostgreSQL", "LLM APIs"],
    features: ["Semantic search", "Source-aware summaries", "Connected notes", "Calm workspace"],
    cover: "cortex",
    status: "Concept build",
    featured: true,
    github: profile.github,
    demo: "#contact",
  },
  {
    id: "pulse",
    index: "02",
    title: "Pulse",
    category: "Realtime analytics",
    description:
      "A live product analytics concept for small teams — streamed events, readable metrics, and a dashboard that surfaces what actually matters without the noise.",
    tech: ["React", "Express.js", "SQL", "WebSockets"],
    cover: "pulse",
    status: "Concept build",
    featured: false,
    github: profile.github,
    demo: "#contact",
  },
  {
    id: "aether",
    index: "03",
    title: "Aether",
    category: "AI design copilot",
    description:
      "An AI-first brief-to-build concept — part prompt studio, part creative collaborator, turning rough ideas into structured plans and interface directions.",
    tech: ["React", "Node.js", "Python", "LLM APIs", "Framer Motion"],
    cover: "aether",
    status: "Concept build",
    featured: false,
    github: profile.github,
    demo: "#contact",
  },
];

export const journey = [
  {
    index: "01",
    period: "Current",
    category: "Education",
    type: "education",
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    description:
      "Building a foundation in computer science, intelligent systems, and software engineering — with a focus on applying what I learn to real products.",
    status: "In progress",
  },
  {
    index: "02",
    period: "Ongoing",
    category: "Hackathons",
    type: "hackathon",
    title: "Hackathon participation",
    description:
      "Collaborating under pressure to turn open-ended problems into working prototypes. Event names, dates, and results will be added once verified.",
    status: "Details pending",
  },
  {
    index: "03",
    period: "Ongoing",
    category: "Open Source",
    type: "opensource",
    title: "Open-source contributions",
    description:
      "Reading codebases, learning from maintainers, and contributing where I can. Repositories and contribution history will be linked here as they go public.",
    status: "Building in public",
  },
  {
    index: "04",
    period: "Upcoming",
    category: "Achievements",
    type: "achievement",
    title: "Technical achievements",
    description:
      "A curated record of verified wins, recognitions, and technical milestones. Nothing is listed until it has been confirmed.",
    status: "Verification pending",
  },
  {
    index: "05",
    period: "Upcoming",
    category: "Certifications",
    type: "certification",
    title: "Certifications & credentials",
    description:
      "Continuous learning across full stack development and applied AI/ML. Credential links will be published here as they are completed.",
    status: "In progress",
  },
];

export const services = [
  {
    number: "01",
    icon: "layers",
    title: "Full Stack Web Development",
    description:
      "End-to-end products built with React, Node.js, and relational databases — from the first wireframe to a deployed, maintainable application.",
    tags: ["Web apps", "APIs", "Databases"],
    featured: true,
  },
  {
    number: "02",
    icon: "brain",
    title: "AI-Powered Applications",
    description:
      "Practical integrations of machine learning and language models into workflows that save time and make products feel genuinely intelligent.",
    tags: ["LLM apps", "ML models", "Automation"],
    featured: false,
  },
  {
    number: "03",
    icon: "monitor",
    title: "Frontend Development",
    description:
      "Fast, accessible interfaces with deliberate typography, motion, and responsive systems that feel as good as they look.",
    tags: ["React", "Design systems", "Motion"],
    featured: false,
  },
  {
    number: "04",
    icon: "sparkles",
    title: "Creative Digital Solutions",
    description:
      "Experimental builds, interactive prototypes, and digital experiences for ideas that don't fit a standard template.",
    tags: ["Prototypes", "Experiments", "Interaction"],
    featured: false,
  },
];

export const projectTypes = [
  "Full stack web application",
  "AI / ML project",
  "Frontend build",
  "Something else",
];

export const socials = [
  {
    label: "GitHub",
    handle: profile.githubHandle,
    href: profile.github,
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    handle: profile.linkedinHandle,
    href: profile.linkedin,
    icon: "linkedin",
    external: true,
  },
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail",
    external: false,
  },
];
