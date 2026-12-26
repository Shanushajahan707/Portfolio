# Personal Portfolio — Shanu Shajahan

A modern, responsive personal portfolio built with **Angular 19**, **Tailwind CSS**, and **AOS** scroll animations. It showcases my work as a MEAN Stack Developer — including live projects, technical skills, and ways to get in touch.

---

## ✨ Features

- **Hero section** with animated typing role, tech stack highlights, social links, and CV download
- **About section** with profile image, background, and quick-info cards
- **Projects showcase** with live demo/source links, technology tags, and hover interactions
- **Skills section** with animated proficiency bars, categorized stacks, and summary stats
- **Contact footer** with email CTA and social profiles
- **Sticky navbar** with smooth scrolling, active-section awareness, and a mobile menu
- **Scroll-to-top button** that appears after scrolling
- **Dark "Midnight" / warm "Ember" theme toggle** persisted in `localStorage`, with a pre-paint script to avoid theme flashes
- **Visitor counter** in the footer powered by CounterAPI (configurable via env vars)
- **Project Universe gateway** — a "Beyond the highlights" section that lazy-loads published projects from the Project Universe public API and links into its discovery page and 3D world, with graceful fallbacks when the API is unreachable
- **Fully responsive** layout with a dark, cinematic theme and cyan accents
- **Accessibility-minded** markup with ARIA labels, focus rings, and reduced-motion-friendly transitions
- **SEO-ready** — meta/OG/Twitter tags, JSON-LD structured data, `robots.txt`, and `sitemap.xml`
- **Featured projects grid** with live demo/source links, technology tags, and staggered scroll animations

---

## 📦 Featured Projects

| Project | Description | Stack | Links |
| --- | --- | --- | --- |
| **Belles Rental Management** | Rental management system for a retail business — items, bookings, availability, and customer rental workflows | Angular, Node.js, MongoDB | [Live](https://belles-rental.vercel.app/) · [Code](https://github.com/Shanushajahan707/belles-rental) |
| **Belles Avenue** | Fashion and beauty shop with digital billing integration | Angular, Tailwind CSS | [Live](https://bellesavenue.vercel.app) · [Code](https://github.com/Shanushajahan707/digitalbilling-frontend) |
| **Expense Tracker** | Personal finance and expense tracking app | Angular, Node.js, MongoDB | [Live](https://myexpenses1.vercel.app/) · [Code](https://github.com/avenuesbeautyhub/expenses) |
| **Live Streaming Platform** | One-to-many live streaming using WebRTC | Angular, Node.js | [Live](https://capture-live.vercel.app/) · [Code](https://github.com/Shanushajahan707/Live-Stream-Frontend) |
| **Weather App** | Real-time weather application | Angular, OpenWeather API | [Live](https://weather-touch.vercel.app/login) · [Code](https://github.com/Shanushajahan707/Weather-App-Frontend) |
| **E-Commerce Platform** | E-commerce site with OTP auth and payment integration | Angular, Node.js, MongoDB | [Live](https://onlineecart.onrender.com) · [Code](https://github.com/Shanushajahan707/Ecommerce-Ecart) |
| **Netflix Clone** | Netflix-like streaming UI | Angular | [Code](https://github.com/Shanushajahan707/Netflix-Clone-Angular) |
| **Welfare Organization System** | Management system for welfare organizations in Kerala | MEAN stack | [Code](https://github.com/Shanushajahan707/Welfare_organization_management_system) |

Project data (title, description, image, links, order) lives in `src/app/component/myprojects/myprojects.component.ts` — reorder the `projects` array to change the display order.

---

## 🛠️ Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | Angular 19 (NgModule architecture) |
| Language | TypeScript, HTML, CSS |
| Styling | Tailwind CSS 4, PostCSS, Autoprefixer |
| Animations | AOS (Animate On Scroll) |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts — Inter, Sora, JetBrains Mono |
| Testing | Karma + Jasmine |

---

## 📁 Project Structure

```text
portfolio/
├── public/                     # Static assets (images as WebP, CV, favicon, robots.txt, sitemap.xml)
├── scripts/
│   └── sync-env.mjs            # Generates src/environments/environment.ts from .env / process.env
│   └── Resume.pdf              # CV served by the hero section
├── src/
│   ├── app/
│   │   ├── component/
│   │   │   ├── navbar/         # Sticky navigation + mobile menu
│   │   │   ├── herosession/    # Hero / landing section
│   │   │   ├── about/          # About me section
│   │   │   ├── myprojects/     # Project cards (data lives in .ts)
│   │   │   ├── universe/       # Project Universe gateway section
│   │   │   ├── skills/         # Skill categories + proficiency bars
│   │   │   └── footer/         # Contact CTA + social links
│   │   ├── app.component.*     # Root shell + scroll-to-top button
│   │   ├── services/
│   │   │   └── universe.service.ts  # Project Universe public API client
│   │   ├── app.module.ts       # App module
│   │   └── app-routing.module.ts
│   ├── index.html              # HTML shell, fonts, AOS setup
│   ├── main.ts                 # Bootstrap entry point
│   └── styles.css              # Global styles + Tailwind import
├── angular.json
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.19+ or 20.11+
- **npm** 9+
- Angular CLI 19 (optional, but recommended)

### Environment variables

The visitor counter is configured through environment variables. Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `COUNTER_API_KEY` | CounterAPI key — only needed for private counters. Leave empty for public counters (browser CORS blocks the `Authorization` header) |
| `COUNTER_WORKSPACE` | Your CounterAPI workspace name |
| `COUNTER_NAME` | Counter identifier (e.g. `portfolio-visits`) |
| `UNIVERSE_API_URL` | Project Universe backend API base (default `https://shanubuildfolio.onrender.com`) |
| `UNIVERSE_URL` | Project Universe frontend URL used for gateway links (default `https://shanubuildfolio.vercel.app`) |

The Project Universe section calls `${UNIVERSE_API_URL}/api/public/projects` directly from the browser. The backend only returns published/public projects and must allow the portfolio origin via its `ALLOWED_ORIGINS` env var (e.g. `https://buildwithme-nu.vercel.app`, plus `http://localhost:4200` for local dev) — otherwise the section shows its graceful fallback state.

`scripts/sync-env.mjs` runs automatically before `npm start`, `npm run build`, `npm run watch`, and `npm test`, generating `src/environments/environment.ts`. Both `.env` and the generated file are gitignored.

On **Vercel**, add the same variables under *Project → Settings → Environment Variables* — `process.env` values take precedence over `.env` at build time, so no `.env` file is needed there.

### Installation

```bash
git clone https://github.com/Shanushajahan707/portfolio.git
cd portfolio
npm install
```

### Development server

```bash
npm start
# or
ng serve
```

Open [http://localhost:4200](http://localhost:4200). The app reloads automatically when source files change.

---

## 🏗️ Building

```bash
npm run build      # production build
npm run watch      # rebuild on file changes (dev)
npm start          # dev server with live reload
```

The production build is written to `dist/portfolio/browser/` (Angular `application` builder) with output hashing and optimization enabled.

To preview the production build locally:

```bash
npx http-server dist/portfolio/browser
```

---

## 🧪 Running Tests

```bash
npm test
# or
ng test
```

Unit tests run with Karma + Jasmine in Chrome.

---

## ✏️ Customization

Most content is data-driven and easy to update:

- **Projects** — edit the `projects` array in `src/app/component/myprojects/myprojects.component.ts`
- **Skills** — edit the `skills` array in `src/app/component/skills/skills.component.ts`
- **Hero text, roles, and social links** — `src/app/component/herosession/herosession.component.html`
- **About copy and quick info** — `src/app/component/about/about.component.html`
- **Contact details and socials** — `src/app/component/footer/footer.component.html` and `src/app/component/navbar/navbar.component.html`
- **CV download** — the hero "Download CV" button points to `pdflocation` in `src/app/component/herosession/herosession.component.ts` (currently a Google Drive direct-download link). `public/Resume.pdf` is also bundled as a fallback asset
- **Visitor counter** — `COUNTER_API_KEY`, `COUNTER_WORKSPACE`, `COUNTER_NAME` in `.env` (see Environment variables above)
- **Project Universe links** — `UNIVERSE_API_URL` / `UNIVERSE_URL` in `.env`
- **Theme colors** — palette tokens in `@theme` and semantic surface vars in `src/styles.css`; light/dark values under `html[data-theme="ember"]`
- **Fonts** — `src/index.html`

---

## ☁️ Deployment

The build output is a static site and can be hosted anywhere. Common options:

- **Vercel** — framework preset: Angular, output directory: `dist/portfolio/browser`
- **Netlify** — build command: `npm run build`, publish directory: `dist/portfolio/browser`
- **GitHub Pages / Render / Cloudflare Pages** — serve the same build output

Make sure the host rewrites unknown routes to `index.html` if you add client-side routing.

---

## 📬 Contact

- **Email:** [shanushajahan707@gmail.com](mailto:shanushajahan707@gmail.com)
- **GitHub:** [@Shanushajahan707](https://github.com/Shanushajahan707)
- **LinkedIn:** [shanushajahan](https://www.linkedin.com/in/shanushajahan/)

---

## 📄 License

This project is a personal portfolio and is shared for reference and inspiration. Please don't republish the personal content, images, or CV as your own.
