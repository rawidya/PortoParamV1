# PortoParamV1 — Personal Portfolio & CTF Writeup Showcase

Personal portfolio website for **Parama Widyadhana Putra Arif**, built with Next.js, TypeScript, and Tailwind CSS. It showcases my cybersecurity journey: skills, experience, achievements, CTF writeups, and articles.

🌐 **Live:** [porto-param-v1.vercel.app](https://porto-param-v1.vercel.app/)

## ✨ Features

- **Hero & about** — intro, role, social links, and downloadable CV.
- **Skills & toolset** — categorized security tools, programming languages, frameworks, databases, and OS.
- **Experience & education timeline** — internship and school history.
- **Achievements & certifications** — CTF finalist awards, workshops, and certificates with preview modal.
- **CTF writeups page** (`/writeups`) — writeup collection with challenge breakdowns and PDF reader modal.
- **Articles / thoughts** — short security articles with reader modal.
- **GitHub contribution graph** and **dark/light theme** with optional ambient audio.

## 🧰 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) & React 18
- TypeScript
- Tailwind CSS
- `lucide-react` icons
- Deployed on Vercel

## 🚀 Getting Started

```bash
git clone https://github.com/rawidya/PortoParamV1.git
cd PortoParamV1
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # run production server
npm run lint    # lint
```

## ✏️ Customizing Content

Most portfolio content is centralized in one file:

- `src/data/portfolioData.ts` — personal info, skills, achievements, experience, education, writeups, articles
- `src/data/rawidyaContributions.ts` — GitHub contribution graph data
- `public/` — CV, certificates, writeup PDFs, images, and audio assets

## 🗂️ Structure

```
src/
├── app/                  # Pages (home, /writeups, layout, globals)
├── components/
│   ├── common/           # ThemeProvider, SkillIcon
│   ├── layout/           # HeaderNav, sidebars
│   └── portfolio/        # Hero, Skills, Timeline, Achievements, Writeups...
├── data/                 # Portfolio & contribution data
└── lib/                  # Types, utilities, ambient audio
public/                   # Static assets (certificates, CV, PDFs, images)
```

## 📄 License

Personal project — content and certificates belong to the author.
