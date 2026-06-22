import ScrollReveal from "../components/ScrollReveal";

const EXPERIENCES = [
  {
    role: "AI & Data Analytics Intern",
    company: "AICTE Virtual Internship",
    duration: "Jun 2025 – Jul 2025",
    type: "Internship · Remote",
    description:
      "Completed a 4-week program focused on applying machine learning to sustainable e-waste classification. Built and evaluated deep learning models with real-world transfer learning pipelines.",
    highlights: [
      "Engineered an image preprocessing pipeline using TensorFlow, applying transfer learning from pretrained CNNs to classify e-waste into 10+ categories",
      "Achieved measurable accuracy improvement by fine-tuning model layers and applying data augmentation on limited labeled datasets",
      "Built an interactive real-time prediction interface to demo classification results for stakeholders",
      "Studied circular economy frameworks and sustainable computing practices as applied to ML systems",
    ],
    skills: ["Python", "TensorFlow", "Transfer Learning", "Data Analytics", "Streamlit"],
    color: "electric",
    logo: "AICTE",
  },
];

const CERTIFICATIONS = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    icon: "AWS",
    color: "from-orange-500/10 to-amber-500/5 border-orange-500/20",
    textColor: "text-orange-400",
    badge: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    icon: "OCI",
    color: "from-red-500/10 to-rose-500/5 border-red-500/20",
    textColor: "text-red-400",
    badge: "bg-red-500/10 text-red-400 border-red-500/20",
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft · AI-900",
    icon: "AZ",
    color: "from-blue-500/10 to-sky-500/5 border-blue-500/20",
    textColor: "text-blue-400",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(56,189,248,0.03), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-electric-400 tracking-widest uppercase">
              03 / Experience
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-electric-400/20 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left column: Experience */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={100}>
              <h2 className="font-display font-bold text-3xl text-slate-100 mb-10">
                Work & Internships
              </h2>
            </ScrollReveal>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-electric-400/30 via-electric-400/10 to-transparent" />

              {EXPERIENCES.map((exp, i) => (
                <ScrollReveal key={i} delay={200 + i * 100}>
                  <div className="relative pl-16 pb-12">
                    {/* Timeline dot */}
                    <div className="absolute left-4 top-1.5 w-4 h-4 rounded-full bg-navy-900 border-2 border-electric-400 shadow-[0_0_12px_rgba(56,189,248,0.4)]" />

                    {/* Content */}
                    <div className="glass rounded-xl border border-electric-400/10 hover:border-electric-400/25 p-6 transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-display font-semibold text-lg text-slate-100">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-electric-400 font-medium text-sm">
                              {exp.company}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="text-slate-500 text-sm">{exp.type}</span>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-slate-500 bg-navy-800 border border-slate-700/50 px-3 py-1.5 rounded-md flex-shrink-0">
                          {exp.duration}
                        </span>
                      </div>

                      <p className="text-slate-400 text-sm leading-relaxed mb-5">
                        {exp.description}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {exp.highlights.map((hl, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                            <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-electric-400 opacity-50" />
                            {hl}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="font-mono text-xs px-2.5 py-1 rounded-md bg-navy-800 border border-slate-700/50 text-slate-400"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right column: Certifications */}
          <div>
            <ScrollReveal delay={100}>
              <h2 className="font-display font-bold text-3xl text-slate-100 mb-10">
                Certifications
              </h2>
            </ScrollReveal>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, i) => (
                <ScrollReveal key={i} delay={200 + i * 120}>
                  <div
                    className={`cert-card glass rounded-xl border p-5 bg-gradient-to-br ${cert.color} transition-all duration-300`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Badge */}
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-sm flex-shrink-0 border ${cert.badge}`}
                      >
                        {cert.icon}
                      </div>
                      <div>
                        <p className="text-slate-200 text-sm font-medium leading-snug mb-1">
                          {cert.name}
                        </p>
                        <p className={`text-xs font-mono ${cert.textColor}`}>
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Education card */}
            <ScrollReveal delay={600}>
              <div className="mt-6 glass rounded-xl border border-violet-400/15 p-5">
                <div className="text-xs font-mono text-slate-500 tracking-wider uppercase mb-4">
                  Education
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-slate-300 text-sm font-medium">
                      VIT Vellore
                    </div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      B.Tech Computer Science · 2022–2026
                    </div>
                    <div className="text-electric-400 font-mono text-xs mt-1">
                      CGPA: 9.06
                    </div>
                  </div>
                  <div className="h-px bg-slate-800" />
                  <div>
                    <div className="text-slate-300 text-sm font-medium">
                      Sri Chaitanya Junior College
                    </div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      Pre-University · MPC · 2020–2022
                    </div>
                    <div className="text-violet-400 font-mono text-xs mt-1">
                      98.1%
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
