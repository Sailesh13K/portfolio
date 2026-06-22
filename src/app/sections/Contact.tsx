import ScrollReveal from "../components/ScrollReveal";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "saileshkattamuri2004@gmail.com",
    href: "mailto:saileshkattamuri2004@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "text-electric-400 border-electric-400/20 hover:border-electric-400/50 hover:bg-electric-400/5",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sailesh-kattamuri",
    href: "https://www.linkedin.com/in/sailesh-kattamuri/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "text-violet-400 border-violet-400/20 hover:border-violet-400/50 hover:bg-violet-400/5",
  },
  {
    label: "GitHub",
    value: "github.com/Sailesh13K",
    href: "https://github.com/Sailesh13K",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: "text-slate-400 border-slate-600/40 hover:border-slate-400/60 hover:bg-slate-400/5",
  },
  {
    label: "LeetCode",
    value: "leetcode.com/u/SaileshKattamuri",
    href: "https://leetcode.com/u/SaileshKattamuri",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
    color: "text-amber-400 border-amber-400/20 hover:border-amber-400/50 hover:bg-amber-400/5",
  },
  {
    label: "Phone",
    value: "+91 6300014504",
    href: "tel:+916300014504",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: "text-emerald-400 border-emerald-400/20 hover:border-emerald-400/50 hover:bg-emerald-400/5",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Glow accent */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(56,189,248,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-electric-400 tracking-widest uppercase">
              05 / Contact
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-electric-400/20 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Headline */}
          <div>
            <ScrollReveal delay={100}>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-100 leading-tight mb-6">
                Let's build something{" "}
                <span className="text-gradient">worth shipping</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                I'm actively looking for full-time roles in backend, full-stack, or
                systems engineering — starting April 2026 after graduation. If you're
                building ambitious software and want someone who can contribute from
                week one, let's talk.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex items-center gap-3 mb-10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-emerald-400 font-mono">
                  Open to opportunities · Graduating April 2026
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <a
                href="mailto:saileshkattamuri2004@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-4 bg-electric-500 hover:bg-electric-400 text-navy-950 font-semibold text-sm rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send me a message
              </a>
            </ScrollReveal>
          </div>

          {/* Right: Contact cards */}
          <div>
            <div className="space-y-3">
              {CONTACT_LINKS.map((link, i) => (
                <ScrollReveal key={link.label} delay={150 + i * 80}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") || link.href.startsWith("tel") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 glass rounded-xl border p-4 transition-all duration-300 group ${link.color}`}
                  >
                    <div className="flex-shrink-0">{link.icon}</div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-slate-500 mb-0.5">
                        {link.label}
                      </div>
                      <div className="text-sm text-slate-300 truncate group-hover:text-slate-100 transition-colors">
                        {link.value}
                      </div>
                    </div>
                    <svg
                      className="w-4 h-4 ml-auto flex-shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <ScrollReveal delay={300}>
          <div className="mt-24 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-slate-600">
              Kattamuri Sailesh · 2026
            </span>
            <span className="font-mono text-xs text-slate-600">
              Designed & built from scratch · VIT Vellore
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
