import ScrollReveal from "../components/ScrollReveal";

const PROJECTS = [
  {
    number: "01",
    title: "Library Resource Management System",
    subtitle: "Production-grade backend platform",
    description:
      "A fully containerized library management backend with multi-role access control. Handles book inventory, member management, and lending workflows — designed with layered architecture and deployed on cloud infrastructure.",
    impact: [
      "Role-based access for Admin, Librarian & Member via Spring Security + JWT",
      "RESTful API with full Swagger/OpenAPI documentation across 15+ endpoints",
      "Dockerized and deployed on Render with a managed PostgreSQL database",
      "JPA/Hibernate ORM with custom exception handling and input validation",
    ],
    stack: ["Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Docker", "Swagger"],
    color: "electric",
    links: {
      github: "https://github.com/Sailesh13K",
      live: "#",
    },
    featured: true,
  },
  {
    number: "02",
    title: "Notes App — Full-Stack Platform",
    subtitle: "End-to-end full-stack application",
    description:
      "A complete notes management system built full-stack from scratch, featuring secure authentication, search, pagination, and per-user data isolation. Containerized and deployed across Render, Vercel, and PostgreSQL.",
    impact: [
      "Stateless JWT authentication with protected route handling on both ends",
      "Responsive React frontend with Axios integration, search, and pagination",
      "Controller–Service–Repository backend with input validation and error handling",
      "Full CI/CD pipeline: Docker, Render (backend), Vercel (frontend)",
    ],
    stack: ["React.js", "Tailwind CSS", "Spring Boot", "PostgreSQL", "JWT", "Docker"],
    color: "violet",
    links: {
      github: "https://github.com/Sailesh13K",
      live: "#",
    },
    featured: true,
  },
  {
    number: "03",
    title: "Early Malware Detection System",
    subtitle: "ML security research project",
    description:
      "A deep learning system that detects malware early by analyzing behavioral API call sequences — before malicious execution completes. Uses prefix-based classification with attention visualization to pinpoint decision points.",
    impact: [
      "BiLSTM + Attention mechanism captures temporal patterns in API call sequences",
      "Time-To-Detection (TTD) metric evaluates early warning capability",
      "Interactive Streamlit app shows prediction confidence and attention heatmaps",
      "Embedding + padding pipeline processes variable-length API sequences uniformly",
    ],
    stack: ["Python", "PyTorch", "BiLSTM", "Attention Mechanism", "Streamlit"],
    color: "emerald",
    links: {
      github: "https://github.com/Sailesh13K",
      live: "#",
    },
    featured: false,
  },
];

const colorMap: Record<string, { border: string; accent: string; bg: string; badge: string }> = {
  electric: {
    border: "border-electric-400/20 hover:border-electric-400/40",
    accent: "text-electric-400",
    bg: "bg-electric-400/5",
    badge: "bg-electric-400/10 text-electric-400 border-electric-400/20",
  },
  violet: {
    border: "border-violet-400/20 hover:border-violet-400/40",
    accent: "text-violet-400",
    bg: "bg-violet-400/5",
    badge: "bg-violet-400/10 text-violet-400 border-violet-400/20",
  },
  emerald: {
    border: "border-emerald-400/20 hover:border-emerald-400/40",
    accent: "text-emerald-400",
    bg: "bg-emerald-400/5",
    badge: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-electric-400 tracking-widest uppercase">
              02 / Projects
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-electric-400/20 to-transparent" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-100 mb-4">
            Things I've built
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <p className="text-slate-400 text-base max-w-2xl mb-16">
            Every project is deployed, documented, and designed for maintainability —
            not just proof-of-concept code.
          </p>
        </ScrollReveal>

        <div className="space-y-8">
          {PROJECTS.map((project, i) => {
            const colors = colorMap[project.color];
            return (
              <ScrollReveal key={project.number} delay={i * 120}>
                <div
                  className={`project-card glass rounded-2xl border ${colors.border} p-8 transition-all duration-300`}
                >
                  <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`project-number font-mono text-3xl font-bold ${colors.accent} opacity-30 transition-colors duration-300`}
                        >
                          {project.number}
                        </span>
                        {project.featured && (
                          <span className={`text-xs font-mono px-2 py-0.5 rounded border ${colors.badge}`}>
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-xl text-slate-100 mb-1">
                        {project.title}
                      </h3>
                      <p className={`text-sm font-mono mb-4 ${colors.accent}`}>
                        {project.subtitle}
                      </p>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded-md bg-navy-800 border border-slate-700/50 text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-2 text-sm ${colors.accent} hover:underline transition-all`}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                          Source
                        </a>
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Live Demo
                        </a>
                      </div>
                    </div>

                    {/* Right: Impact bullets */}
                    <div className="lg:col-span-3">
                      <div className={`rounded-xl ${colors.bg} border ${colors.border} p-6 h-full`}>
                        <div className="text-xs font-mono text-slate-500 mb-4 tracking-wider uppercase">
                          Key Implementation Details
                        </div>
                        <ul className="space-y-3">
                          {project.impact.map((point, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <span className={`mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full ${colors.accent.replace("text-", "bg-")} opacity-60`} />
                              <span className="text-sm text-slate-300 leading-relaxed">
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/Sailesh13K"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-slate-400 hover:text-electric-400 border border-slate-700 hover:border-electric-400/40 px-6 py-3 rounded-lg transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              See more on GitHub
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
