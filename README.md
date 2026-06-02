# AURA // Weather & News Dashboard SPA

An ultra-premium, highly optimized Single Page Application (SPA) that delivers a **Luxury Minimal / Dark Cinematic** editorial workspace, seamlessly combining real-time global weather forecasts with real-time world headlines.

Built strictly under `d:\azentrix-task2` using **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP**.

---

## 💻 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, Custom CSS (oklch color space)
- **Animations:** Framer Motion (spring physics, layout animations), GSAP (stagger reveals)
- **Icons:** Lucide React
- **Data Fetching & State:** React Hooks, Fetch API, Local/Session Storage caching

---

## 🎨 Creative Design & Aesthetics

AURA avoids the generic "AI UI" block templates, opting instead for a bespoke editorial print-inspired architecture featuring **Outfit** for sans-serif readability and **Syne** for bold, premium display headers:

1. **Cinematic Color Palette (`oklch`)**:
   - **Dark Obsidian (Default)**: Dark Obsidian Carbon base (`oklch(0.12 0.01 286)`), Warm Ivory text typography (`oklch(0.97 0.01 85)`), and floating glassmorphic container panels.
   - **Editorial Light**: Warm Ivory layout (`oklch(0.98 0.01 85)`) paired with Rich Slate-Gold lettering (`oklch(0.16 0.02 85)`).
   - **Premium Accents**: Luxury metallic gold (`oklch(0.78 0.10 86)`) and sophisticated silver accents.
2. **Ambient Weather Auroras**: Slow-pulsing background radial gradient spheres dynamically shift color to match the searched city's current weather condition (e.g., gold/amber glows for sunny skies, deep indigo/violet mist for storms, soft slate gradients for mist/overcast conditions).
3. **Double-Animation Stack**:
   - **GSAP**: Orchestrates high-fidelity entrance stagger-reveals when the page boots up.
   - **Framer Motion**: Manages organic spring-based state changes, expanding focus inputs, active tab indicators, and modal prompts.

---

## 🏗️ Architectural Overview & SoC

AURA employs a client-heavy, modular architecture focusing on high-performance rendering, strict Separation of Concerns (SoC), and graceful degradation.

### Core Architecture
- **Single Page Application (SPA) Model:** Built predominantly with React Client Components (`"use client"`) to allow for complex, interactive DOM manipulations and immediate state feedback.
- **Resilient Data Layer:** Interacts with OpenWeatherMap and GNews APIs. It implements robust error handling, rate-limit detection, and falls back seamlessly to a premium local mock-data provider if external APIs fail or keys are absent.
- **Client-Side Caching Strategy:** Uses `sessionStorage` with a 10-minute TTL for API responses to drastically reduce redundant network requests and avoid rate limits.

### Component Structure
AURA is engineered with strict Separation of Concerns across modular packages:

- `app/page.tsx`: Core controller linking geolocation states, search actions, active news categories, and background weather glows.
- `components/WeatherCard.tsx`: Displays weather data metrics (feels-like, wind speed, humidity, visibility) using bespoke pulsing vector HSL illustrations instead of standard png weather icons. Features locate-me geolocation and input spring stretch transitions.
- `components/NewsFeed.tsx`: Category selector with layout-id animation, news card structures with dynamic load-more pagination, image loader boundaries, and interactive hover-beam sweeps.
- `components/ApiSettingsModal.tsx`: Confetti-exploding settings panel to configure API keys for **OpenWeatherMap**, **GNews**, and **NewsAPI.org** directly inside the user's browser, saving them securely to `localStorage`.
- `components/ModeToggle.tsx`: Animated spring-physics light/dark control with theme state memory.
- `lib/api.ts` & `lib/mockData.ts`: Cache-enabled client service layer executing coordinates/city API queries with instant premium offline fallback triggers if rate limits occur.

---

## ⚙️ Quick Start & Installation

### Prerequisite
Ensure that you have `pnpm` globally installed on your system.

### 1. Bootstrap Dependencies
Run the installation in the project root:
```powershell
pnpm install
```

### 2. Launch Local Dev Server
Power up the development server:
```powershell
pnpm dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 3. Production Build Validation
To verify static compilation optimization and compile status:
```powershell
pnpm run build
```

---

## 🛡️ Robust Integration Features

- **Zero-Key Out-Of-The-Box UX**: If you do not have active API keys yet, the dashboard launches with beautiful, highly realistic pre-seeded editorial mock weather profiles and headlines.
- **Client Hydration Safety**: LocalStorage lookups operate strictly within React hooks to avoid Next.js compilation mismatches.
- **Session Caching**: Weather and news requests are cached locally in `sessionStorage` with a 10-minute time-to-live (TTL) to avoid redundant API queries.
