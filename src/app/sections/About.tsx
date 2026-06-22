import ScrollReveal from "../components/ScrollReveal";

const STATS = [
  { value: "9.06", label: "CGPA at VIT", suffix: "" },
  { value: "3", label: "Cloud Certifications", suffix: "+" },
  { value: "3", label: "Production Projects", suffix: "" },
  { value: "98.1", label: "Pre-University Score", suffix: "%" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-electric-400 tracking-widest uppercase">
              01 / About
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-electric-400/20 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <ScrollReveal delay={100}>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-100 leading-tight mb-6">
                Engineering systems that{" "}
                <span className="text-gradient">scale with intent</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-slate-400 text-base leading-relaxed mb-6">
                I'm a final-year Computer Science student at VIT Vellore with a strong
                foundation in backend engineering and full-stack development. My work
                lives at the intersection of clean architecture, secure systems, and
                meaningful user experiences.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-slate-400 text-base leading-relaxed mb-6">
                Beyond coursework, I've built and deployed production systems: a
                role-based library platform secured with JWT, a containerized full-stack
                notes application, and a machine-learning malware detector that operates
                on raw API call sequences. Each project reflects a preference for
                depth — not just features, but resilient, maintainable architecture.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                I hold cloud certifications from AWS, Microsoft Azure, and Oracle Cloud,
                demonstrating fluency across major infrastructure providers. I'm actively
                seeking roles where I can contribute to impactful backend or full-stack
                products from day one.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <div className="flex flex-wrap gap-3">
                {[
                  "Spring Boot",
                  "React",
                  "Java",
                  "PostgreSQL",
                  "Docker",
                  "AWS",
                  "PyTorch",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-3 py-1.5 rounded-md bg-navy-800 border border-electric-400/15 text-slate-400 skill-pill"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Stats grid */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={150 + i * 100}>
                  <div className="glass rounded-xl p-6 border border-electric-400/10 hover:border-electric-400/25 transition-all duration-300 group">
                    <div className="font-display font-bold text-4xl text-gradient mb-2 group-hover:glow-text transition-all">
                      {stat.value}
                      <span className="text-electric-400 text-2xl">
                        {stat.suffix}
                      </span>
                    </div>
                    <div className="text-sm text-slate-500">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Education card */}
            <ScrollReveal delay={500}>
              <div className="mt-4 glass rounded-xl p-6 border border-violet-400/10 hover:border-violet-400/25 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-violet-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-slate-200 font-medium text-sm">
                      Vellore Institute of Technology
                    </div>
                    <div className="text-slate-500 text-xs mt-1">
                      B.Tech Computer Science · 2022 – 2026
                    </div>
                    <div className="text-electric-400 font-mono text-xs mt-2">
                      CGPA: 9.06 / 10.0
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
