# Buzz Interactive — Website Recreation

A responsive, multi-section digital agency website recreation inspired by the public-facing Buzz Interactive website. The project is built with React, TypeScript, Vite, and Tailwind CSS, with custom interactions, motion effects, portfolio content, service pages, and contact-oriented UI.

> **Project status:** Front-end implementation / website recreation. This repository is not an official Buzz Interactive product and is not affiliated with or endorsed by Buzz Interactive.

## Overview

The application presents a digital agency through a collection of client-side views:

- Home page with agency positioning, selected work, services, metrics, and testimonials.
- About page.
- Case studies / selected work page.
- Services overview and individual service detail views.
- Blog page with category filtering.
- Contact page with a multi-field project inquiry form.
- Interactive navigation, service mega-menu, chat-style guided inquiry widget, legal/careers modal, custom cursor, and custom scroll UI.

The app uses local content and bundled assets. The current repository does not include a production API or database.

## Technology Stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Language | TypeScript |
| Build tool / dev server | Vite 8 |
| Styling | Tailwind CSS 4, custom CSS |
| Icons | Lucide React |
| Animation | GSAP, Lottie Web, CSS animations |
| Interactive physics | Matter.js |
| Runtime | Node.js |
| Package manager lockfile | Bun (`bun.lock`) |

## Getting Started

### Prerequisites

- Node.js 22.12 or later is recommended for the Vite 8 toolchain.
- npm (bundled with Node.js) or Bun.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd buzz-interactive-real
```

### 2. Install dependencies

Using npm:

```bash
npm install
```

Or using Bun:

```bash
bun install
```

### 3. Start the development server

```bash
npm run dev
```

The Vite server is configured to listen on port `3000` and all network interfaces. Open:

```text
http://localhost:3000
```

### 4. Create a production build

```bash
npm run build
```

The optimized production output is generated in the `dist/` directory.

### 5. Preview the production build locally

```bash
npm run preview
```

Vite prints the preview URL in the terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server on port 3000. |
| `npm run build` | Builds the application for production. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs the TypeScript compiler in no-emit mode. |
| `npm run clean` | Removes `dist` and `server.js` using a Unix-style shell command. |

There is currently no `test` script in `package.json`. The repository contains Node test-runner test files. After installing dependencies, they can be run with:

```bash
npx tsx --test src/utils/agencyData.test.ts src/utils/chatWidget.test.ts src/utils/scroller.test.ts
```

## Project Structure

```text
.
├── public/
│   ├── assets/
│   │   └── aistudio/          # Additional image assets
│   └── official/
│       ├── fonts/             # Local font files
│       ├── images/            # Image and SVG assets
│       ├── lottie/            # Lottie animation JSON files
│       ├── services/          # Service-related imagery
│       └── videos/            # Portfolio videos
├── src/
│   ├── components/            # Page sections and reusable UI components
│   ├── hooks/                 # Reusable React hooks
│   ├── utils/                 # Content, state helpers, and utility functions
│   ├── App.tsx                # Main application and view switching
│   ├── index.css              # Global styles, fonts, and animations
│   └── main.tsx               # React application entry point
├── .env.example               # Example AI Studio environment variables
├── index.html                 # HTML shell and basic SEO metadata
├── package.json
├── bun.lock
└── tsconfig.json
```

## Main Views and Components

| View / component | Responsibility |
|---|---|
| `HomePage` | Main landing page and agency overview. |
| `AboutPage` | Agency introduction and metrics. |
| `WorkPage` | Portfolio and case-study presentation. |
| `ServicesPage` | Service categories and service discovery. |
| `SingleServicePage` | Detailed service information and related content. |
| `BlogPage` | Blog listing and category filters. |
| `ContactPage` | Project inquiry form and validation UI. |
| `Navbar` | Primary navigation and services mega-menu. |
| `ChatWidget` | Guided, chat-style inquiry experience. |
| `ContactFooter` | Footer content and additional contact/project CTA sections. |
| `InfoModal` | Informational, legal, and careers modal UI. |
| `CustomCursor` | Pointer-following cursor treatment on supported devices. |
| `CustomScroller` | Custom scroll progress and scroll-to-top controls. |
| `LottiePlayer` | Loads and renders local Lottie animation data. |

## Configuration and Environment Variables

The `.env.example` file contains:

- `GEMINI_API_KEY`
- `APP_URL`

These values are described for an AI Studio / Cloud Run environment. The inspected front-end source does not currently import or call the Google GenAI SDK, and no backend service is included in this repository. Therefore, these variables are **not required to run the current front-end locally**.

Do not commit real API keys or secrets. If AI functionality is added later, keep credentials on a server-side API and never expose private keys in browser code.

## Content and Asset Notes

- Agency content, portfolio entries, testimonials, logos, images, fonts, videos, and animation files are stored locally or defined in the source.
- Portfolio project links in the source point to external project/demo websites.
- Review the licensing and usage rights for all logos, client marks, photographs, fonts, videos, and other third-party assets before publishing or redistributing this project.
- Replace any reference content or assets you do not have permission to use.

## Current Implementation Boundaries

The current codebase is primarily a front-end recreation:

- Page switching is managed with React state in `App.tsx`; a routing library and URL-based routes are not configured.
- The contact form validates input and displays an in-app confirmation state. The inspected submit handler does not send the inquiry to an API, email service, or CRM.
- The chat widget is a guided, scripted inquiry flow; it is not currently connected to a live AI model or conversation backend.
- No database, authentication system, admin dashboard, or server-side API is included.
- Blog and portfolio content are local source data rather than CMS-driven content.

These boundaries should be addressed before treating the project as a production lead-generation platform.

## Recommended Next Steps

1. Connect the contact form to a secure backend or trusted form/CRM provider, including server-side validation, spam protection, and clear success/failure handling.
2. Persist chat-widget inquiries through the same lead pipeline; do not present a lead as received until the server confirms successful submission.
3. Add URL-based routing, meaningful page titles, canonical URLs, and a working not-found route.
4. Complete technical SEO with page-specific metadata, Open Graph images, structured data where appropriate, `robots.txt`, and an XML sitemap.
5. Audit image/video sizes, lazy loading, responsive media, and Core Web Vitals on real devices.
6. Add automated test and CI scripts for type-checking, unit tests, and production builds.
7. Audit keyboard navigation, focus management, color contrast, and reduced-motion behavior across every view.

## Quality Checks

Run the following before deployment:

```bash
npm run lint
npm run build
npx tsx --test src/utils/agencyData.test.ts src/utils/chatWidget.test.ts src/utils/scroller.test.ts
```

Also test the site manually at mobile, tablet, and desktop widths, and verify every form, navigation item, external link, modal, and animation.

## Reference

- Public website used for comparison: <https://www.buzzinteractive.co/>
- This project is an independent recreation for development and learning purposes.
