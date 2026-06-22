import ScrollReveal from "../components/ScrollReveal";

const SKILL_GROUPS = [
  {
    category: "Languages",
    icon: "{ }",
    color: "electric",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "SQL", level: 85 },
      { name: "TypeScript", level: 65 },
    ],
  },
  {
    category: "Frameworks",
    icon: "⬡",
    color: "violet",
    skills: [
      { name: "Spring Boot", level: 88 },
      { name: "React.js", level: 82 },
      { name: "Spring Security", level: 82 },
      { name: "PyTorch", level: 70 },
    ],
  },
  {
    category: "Databases",
    icon: "◈",
    color: "emerald",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "JPA / Hibernate", level: 83 },
    ],
  },
  {
    category: "Tools & Cloud",
    icon: "⬢",
    color: "amber",
    skills: [
      { name: "Docker", level: 78 },
      { name: "AWS", level: 72 },
      { name: "Git", level: 88 },
      { name: "Swagger / OpenAPI", level: 80 },
      { name: "Postman", level: 85 },
    ],
  },
  {
    category: "Core CS",
    icon: "∑",
    color: "rose",
    skills: [
      { name: "DSA", level: 85 },
      { name: "OOP", level: 90 },
      { name: "DBMS", level: 84 },
      { name: "OS", level: 78 },
      { name: "Computer Networks", level: 75 },
    ],
  },
];

const colorConfig: Record<string, { bar: string; icon: string; border: string; accent: string }> = {
  electric: {
    bar: "bg-electric-400",
    icon: "text-electric-400 bg-electric-400/10 border-electric-400/20",
    border: "border-electric-400/15 hover:border-electric-400/35",
    accent: "text-electric-400",
  },
  violet: {
    bar: "bg-violet-400",
    icon: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    border: "border-violet-400/15 hover:border-violet-400/35",
    accent: "text-violet-400",
  },
  emerald: {
    bar: "bg-emerald-400",
    icon: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    border: "border-emerald-400/15 hover:border-emerald-400/35",
    accent: "text-emerald-400",
  },
  amber: {
    bar: "bg-amber-400",
    icon: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    border: "border-amber-400/15 hover:border-amber-400/35",
    accent: "text-amber-400",
  },
  rose: {
    bar: "bg-rose-400",
    icon: "text-rose-400 bg-rose-400/10 border-rose-400/20",
    border: "border-rose-400/15 hover:border-rose-400/35",
    accent: "text-rose-400",
  },
};

const ALL_TAGS = [
  "Spring Boot",
  "React.js",
  "Java",
  "Python",
  "SQL",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "JWT",
  "Swagger",
  "Postman",
  "Git",
  "JPA",
  "Hibernate",
  "TailwindCSS",
  "PyTorch",
  "BiLSTM",
  "TensorFlow",
  "Streamlit",
  "REST API",
  "Spring Security",
  "AWS",
  "Azure",
  "Oracle Cloud",
  "DSA",
  "OOP",
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-electric-400 tracking-widest uppercase">
              04 / Skills
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-electric-400/20 to-transparent" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-100 mb-4">
            Technical Arsenal
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <p className="text-slate-400 text-base mb-16 max-w-xl">
            Depth in backend engineering, breadth across the full stack — with cloud
            fluency to ship end-to-end.
          </p>
        </ScrollReveal>

        {/* Skill groups grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SKILL_GROUPS.map((group, i) => {
            const colors = colorConfig[group.color];
            return (
              <ScrollReveal key={group.category} delay={100 + i * 80}>
                <div
                  className={`glass rounded-xl border ${colors.border} p-6 transition-all duration-300 h-full`}
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center font-mono text-base ${colors.icon}`}
                    >
                      {group.icon}
                    </div>
                    <h3 className="font-display font-semibold text-slate-200 text-sm tracking-wide">
                      {group.category}
                    </h3>
                  </div>

                  {/* Skills with bars */}
                  <div className="space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm text-slate-300 font-medium">
                            {skill.name}
                          </span>
                          <span className={`text-xs font-mono ${colors.accent}`}>
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1 bg-navy-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${colors.bar} transition-all duration-1000`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Tag cloud */}
        <ScrollReveal delay={300}>
          <div className="glass rounded-2xl border border-slate-700/30 p-8">
            <div className="text-xs font-mono text-slate-500 tracking-wider uppercase mb-6">
              Full Tech Stack
            </div>
            <div className="flex flex-wrap gap-2.5">
              {ALL_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="skill-pill font-mono text-xs px-3 py-1.5 rounded-md bg-navy-800 border border-slate-700/50 text-slate-400 transition-all duration-250"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
