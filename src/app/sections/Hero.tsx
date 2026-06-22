"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Full-Stack Engineer",
  "Backend Architect",
  "Cloud & AI Enthusiast",
  "Systems Builder",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayed((prev) =>
            isDeleting
              ? prev.slice(0, -1)
              : current.slice(0, prev.length + 1)
          );
        },
        isDeleting ? 45 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Radial glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.07) 0%, rgba(167,139,250,0.04) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Floating code fragments */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {[
          { text: "SpringBoot", top: "15%", left: "8%", delay: "0s" },
          { text: "React.jsx", top: "25%", right: "10%", delay: "1.5s" },
          { text: "PostgreSQL", top: "70%", left: "6%", delay: "3s" },
          { text: "Docker", bottom: "20%", right: "8%", delay: "0.8s" },
          { text: "JWT Auth", top: "55%", left: "80%", delay: "2s" },
          { text: "@Entity", top: "40%", left: "4%", delay: "1s" },
          { text: "BiLSTM", bottom: "30%", right: "15%", delay: "2.5s" },
        ].map((item, i) => (
          <span
            key={i}
            className="absolute font-mono text-xs text-electric-400/20 animate-float"
            style={{
              top: item.top,
              left: "left" in item ? item.left : undefined,
              right: "right" in item ? item.right : undefined,
              bottom: "bottom" in item ? item.bottom : undefined,
              animationDelay: item.delay,
              animationDuration: `${5 + i * 0.7}s`,
            }}
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-electric-400/20 text-xs font-mono text-slate-400 mb-10 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Open to new opportunities · Graduating April 2026
        </div>

        {/* Name */}
        <h1
          className={`font-display font-bold tracking-tight mb-4 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: "1.05" }}
        >
          <span className="text-slate-100">Kattamuri</span>
          <br />
          <span className="text-gradient glow-text">Sailesh</span>
        </h1>

        {/* Typewriter role */}
        <div
          className={`h-10 flex items-center justify-center mb-6 transition-all duration-700 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-mono text-lg md:text-xl text-electric-400">
            {displayed}
            <span className="animate-pulse text-violet-400">|</span>
          </span>
        </div>

        {/* Tagline */}
        <p
          className={`max-w-2xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed mb-12 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          I architect production-grade systems where{" "}
          <span className="text-slate-300">Spring Boot backends</span>,{" "}
          <span className="text-slate-300">React frontends</span>, and{" "}
          <span className="text-slate-300">cloud infrastructure</span> converge —
          with a 9.06 CGPA and 3 cloud certifications to back it up.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 mb-16 transition-all duration-700 delay-400 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button
            onClick={() => handleScrollTo("#projects")}
            className="group relative px-7 py-3.5 bg-electric-500 hover:bg-electric-400 text-navy-950 font-semibold text-sm rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]"
          >
            <span className="relative z-10">View My Work</span>
          </button>
          <button
            onClick={() => handleScrollTo("#contact")}
            className="px-7 py-3.5 border border-electric-400/30 hover:border-electric-400/60 text-slate-300 hover:text-slate-100 font-medium text-sm rounded-lg transition-all duration-300 hover:bg-electric-400/5"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div
          className={`flex items-center justify-center gap-6 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            {
              label: "GitHub",
              href: "https://github.com/Sailesh13K",
              icon: (
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              ),
            },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/sailesh-kattamuri/",
              icon: (
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              ),
            },
            {
              label: "LeetCode",
              href: "https://leetcode.com/u/SaileshKattamuri",
              icon: (
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
              ),
            },
            {
              label: "Email",
              href: "mailto:saileshkattamuri2004@gmail.com",
              icon: (
                <>
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </>
              ),
            },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-slate-500 hover:text-electric-400 transition-all duration-300"
              aria-label={link.label}
            >
              <svg
                className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                {link.icon}
              </svg>
              <span className="text-xs font-mono hidden sm:block">{link.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs font-mono text-slate-600 tracking-widest">
          SCROLL
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-600 to-transparent" />
      </div>
    </section>
  );
}
