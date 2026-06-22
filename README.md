# Kattamuri Sailesh — Portfolio

A production-grade personal portfolio website built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **TypeScript**. Designed to be recruiter-first, loading within 5–10 seconds with strong visual identity and role-specific content.

## Role Classification

**Primary Role:** Full-Stack Engineer (with AI/ML breadth)  
**Seniority:** Junior (graduating April 2026)  
**Key Strengths:** Spring Boot backend architecture, full-stack deployment, cloud-certified, ML engineering fundamentals

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#050D1A` (deep navy) |
| Surface | `#0F2040` (glass panels) |
| Accent Primary | `#38BDF8` (electric blue) |
| Accent Secondary | `#A78BFA` (soft violet) |
| Body Text | `#94A3B8` (slate-400) |
| Display Font | Space Grotesk |
| Body Font | Inter |
| Code Font | JetBrains Mono |

---

## Project Structure

```
sailesh-portfolio/
├── src/
│   └── app/
│       ├── components/
│       │   ├── Navbar.tsx        # Sticky nav with scroll-aware transparency
│       │   └── ScrollReveal.tsx  # Intersection Observer animation wrapper
│       ├── sections/
│       │   ├── Hero.tsx          # Typewriter role + animated hero
│       │   ├── About.tsx         # Bio + stat cards + education
│       │   ├── Projects.tsx      # 3 featured projects with impact bullets
│       │   ├── Experience.tsx    # Internship timeline + certifications
│       │   ├── Skills.tsx        # Skill bars by category + tag cloud
│       │   └── Contact.tsx       # Contact cards + CTA
│       ├── globals.css           # Tailwind + custom utilities + animations
│       ├── layout.tsx            # Root layout with fonts + metadata
│       └── page.tsx              # Main page assembler
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

---

## Local Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/Sailesh13K/sailesh-portfolio.git
cd sailesh-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

No environment variables required. The project runs entirely client-side with no external API dependencies.

---

## Features

- **Dark-only design** — deep navy background with electric blue + violet accents
- **Typewriter hero** — cycles through role titles with blinking cursor
- **Scroll-reveal animations** — staggered fade-up via IntersectionObserver
- **Floating code fragments** — ambient animated tech keywords in the hero
- **Glass morphism cards** — backdrop blur with gradient borders
- **Skill bars** — categorized proficiency visualization
- **Responsive nav** — hamburger menu on mobile with smooth scroll
- **Zero external dependencies** — only Next.js, Tailwind, and Google Fonts

---

## Sections

| # | Section | Purpose |
|---|---------|---------|
| 01 | Hero | Strong tagline, typewriter roles, social links |
| 02 | About | Bio, stat cards, education, key tech tags |
| 03 | Projects | 3 production projects with impact bullets and stack |
| 04 | Experience | AICTE internship + 3 cloud certifications |
| 05 | Skills | Skill bars by category + full tech tag cloud |
| 06 | Contact | Contact cards + open-to-work status |

---

## Contact

- **Email:** saileshkattamuri2004@gmail.com
- **LinkedIn:** [sailesh-kattamuri](https://www.linkedin.com/in/sailesh-kattamuri/)
- **GitHub:** [Sailesh13K](https://github.com/Sailesh13K)
- **LeetCode:** [SaileshKattamuri](https://leetcode.com/u/SaileshKattamuri)
