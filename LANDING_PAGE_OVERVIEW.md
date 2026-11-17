# Nexa Sapiens — Landing Page Architecture & Overview

Comprehensive documentation of the **Nexa Sapiens** Next.js 15 landing page: what has been built, the design system, structural sections, interactive components, motion choreography, and technical implementation.

---

## 1. Executive Summary & Brand Identity

* **Studio:** **Nexa Sapiens** (3-Developer Custom Software Studio based in India).
* **Value Proposition:** Custom software that replaces operational chaos. Building internal operations platforms, multi-tenant HRMS, and data reconciliation pipelines for mid-sized BPOs, manufacturers, and distributors (100–1,000 employees).
* **Core Philosophy:** Direct access to 3 senior developers with zero sales rep overhead, fixed-milestone pricing, plain writing, and deterministic delivery.
* **Technology Foundation:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.4, and GSAP 3.12.5 ScrollTrigger.

```
+-----------------------------------------------------------------------------------+
|  [Header: Logo | Nav: Work, Services, FAQ, About | IST Clock | Booking CTA]        |
|                                                                                   |
|  [Hero: 3-Dev Studio Badge | Bold Display Headline | Lead Pitch | Bottom Bar]     |
|                                                                                   |
|  [Studio Profile: 2-Column Rationale + 3 Interactive Numbered Navigation Rows]    |
|                                                                                   |
|  [Marquee Strip: Continuous Infinite Logo Loop of Client Sectors & Domains]       |
+-----------------------------------------------------------------------------------+
|  [Selected Work: Asymmetrical Staggered Grid with Opposite Scroll Parallax]       |
|    - Card 1 (Left, offset): Airvincible BPO HRMS                                  |
|    - Card 2 (Right, top):   Ekta Enterprises Compliance Platform                  |
|    - Card 3 (Left, top):    Supervisor Dispatch & Shift Handover Console          |
|    - Card 4 (Right, offset): Automated Data Pipeline & ERP Sync                   |
+-----------------------------------------------------------------------------------+
|  [Services: 4 High-Contrast Cards with Geometric Accent Visuals]                  |
|    - 01: Internal Operations Platforms & Admin Consoles                           |
|    - 02: Multi-Tenant HRMS & Automated Payroll                                    |
|    - 03: Data Pipelines, ERP Sync & Batch Reconciliation                          |
|    - 04: Legacy Database Migrations & Spreadsheet Replacements                    |
+-----------------------------------------------------------------------------------+
|  [Testimonials: Full-Width Wave Band Background + Interactive Carousel Slider]   |
+-----------------------------------------------------------------------------------+
|  [FAQ: Interactive Accordion (Pricing, Code Ownership, 3-Dev Studio Model)]       |
+-----------------------------------------------------------------------------------+
|  [Footer: Studio Badges | Location & Contact | Sitemap Navigation]                |
+-----------------------------------------------------------------------------------+
```

---

## 2. Design System & Tokens

### Color Palette
The aesthetic utilizes high-contrast ink and lavender tones, paired with airy surface layers:

| Token Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| `ink` | `#140018` | Deep primary typography, high-contrast dark buttons, icons, borders |
| `lavender` | `#dbe8fb` | Hero and services background surface, soft highlight container |
| `lighter` | `#e7f0fd` | Secondary pill buttons, hover states, accent borders |
| `lightest` | `#f4f8fe` | Subtle card background tints |
| `muted` | `#645d73` | Descriptive body copy, subtitle text, metadata tags |
| `surface` | `#fcfcfd` | Pure card and panel background canvas |

### Typography
1. **Headings & Display:** `PP Mori` (Medium `500`, Semibold `600`, Extrabold `800`) loaded locally via `public/fonts/` with zero layout shifts, with Google Font fallback to `Plus Jakarta Sans`.
2. **Body Prose:** `Plus Jakarta Sans` / `PP Mori`.
3. **Data, Metrics & Code:** `JetBrains Mono` for badges, timestamps, URLs, and numeric readouts.

### Visual Effects & Atmosphere
* **Grain Overlay Canvas (`GrainOverlay.tsx`):** A custom HTML5 Canvas overlay rendering a persistent, subtle analog film grain with fallback SVG fractal noise filter.
* **Ambient Floating Blobs (`AmbientBlobs.tsx`):** Three SVG radial blobs animated via GSAP sine wave loops (`yoyo: true`) in the background of the hero container.
* **Magnetic Pills (`btn-pill`):** Buttons with physics-based hover scaling (`scale(1.03)`).

---

## 3. Section-by-Section Architecture

### Section 1: The Top Lavender Container (`#top`)
An expansive, rounded card container (`rounded-[2.75rem] bg-lavender p-4 sm:p-7 md:p-10 border border-ink/5`) encompassing Header, Hero, Studio Profile, and Logo Marquee:

1. **Navigation Header (`Header.tsx`):**
   * **Logo:** Three skewed pill bars with hover animation + "Nexa Sapiens" display font.
   * **Navigation Links:** `Work`, `Services`, `FAQ`, and `About` with active-route visual feedback.
   * **Live IST Clock (`IndiaClock.tsx`):** Real-time clock showing current Indian Standard Time (IST) updated every second with a live pulsing status indicator (`Gurugram, IN · 17:30 IST`).
   * **Booking CTA:** Direct link to consultation booking (`NEXA_CONFIG.BOOKING_URL`).

2. **Hero Pitch:**
   * **Eyebrow Badge:** `3-DEVELOPER CUSTOM SOFTWARE STUDIO · INDIA` with glowing pulse dot.
   * **Headline:** *"Built to run operations & designed to stay reliable"* (`text-4xl sm:text-6xl md:text-7xl font-extrabold`).
   * **Subtitle:** Highlights the studio's exact target audience (mid-sized BPOs, manufacturers, distributors).
   * **Status Bar:** Client slot availability indicator (`3 Developers · 1 client slot open for Q2 2026`) and primary booking action.

3. **Integrated Studio Profile (About Section, `#about`):**
   * Two-column layout contrasting traditional agency bloat with direct senior-engineer execution.
   * **Interactive Numbered Rows:** Three full-width rows with hover slide-up fill transitions:
     * `(01) See selected work` $\rightarrow$ navigates to `/work`.
     * `(02) Delivery process & pricing` $\rightarrow$ navigates to `/book`.
     * `(03) Book a free consultation` $\rightarrow$ direct booking flow.

4. **Continuous Logo Marquee:**
   * High-performance CSS marquee (`marquee-track`) cycling domain and client emblems.
   * Edge gradient masks creating seamless fade-in/fade-out at viewport borders.
   * Pauses on hover to allow users to inspect client logos.

---

### Section 2: Selected Work & Opposite Parallax Grid (`#work`)
* **Section Title:** *"What we built and what changed."*
* **Asymmetrical 2-Column Layout:**
  * Cards are deliberately staggered:
    * Left Column: Airvincible (offset down by `md:mt-24`) & Supervisor Dispatch Console.
    * Right Column: Ekta Enterprises (top-aligned) & Automated Data Pipeline (offset down by `md:mt-20`).
* **Opposite Scroll Parallax Engine:**
  * Left cards are wrapped in `.parallax-card-left` (glide slightly downward: `y: -28px` $\rightarrow$ `+28px`).
  * Right cards are wrapped in `.parallax-card-right` (glide in the opposite direction: `y: +28px` $\rightarrow$ `-28px`).
  * As the visitor scrolls down, the two columns subtly move past each other in opposite directions, resting at `y: 0` when centered in view.
  * Controlled by GSAP ScrollTrigger with `scrub: 1.2` for smooth physical inertia.
  * Disables vertical displacement on mobile to maintain clean single-column stacking without overlap.
* **Featured Projects:**
  1. **Airvincible:** Multi-tenant HRMS replacing attendance spreadsheets across 3 branches.
  2. **Ekta Enterprises:** Compliance & operations platform with legacy ETL across 4 warehouses.
  3. **Workforce Shift Handover UI:** Real-time supervisor dispatch with exception sign-offs.
  4. **Data Pipeline & Reconciliation:** Scheduled nightly batch reconciliation between regional hubs and ERP.

---

### Section 3: Core Services Grid (`#services`)
Set within a high-contrast lavender container (`rounded-[2.75rem]`):
* **Left Column:** Sticky title, explanation of methodology, and direct consultation CTA.
* **Right Column:** 4 detailed service cards with custom vector geometry (`shape-1.svg` to `shape-4-licht.svg`):
  1. **Internal Operations Platforms & Admin Consoles:** Multi-step approval workflows, RBAC, high-density data tables.
  2. **Multi-Tenant HRMS & Automated Payroll:** Complex shift rules, biometric ingestion, overtime formula engines.
  3. **Data Pipelines, ERP Sync & Batch Reconciliation:** Scheduled cron jobs, audit trails, two-way sync pipelines.
  4. **Legacy Database Migrations & Spreadsheet Replacements:** Safe migration of fragile spreadsheets into robust PostgreSQL schemas.

---

### Section 4: Testimonials & Social Proof (`#testimonials`)
* **Background Visual:** Animated continuous wave band (`shape-band.svg`, 45-second linear wave marquee).
* **Testimonial Slider (`TestimonialSlider.tsx`):**
  * Displays authentic client feedback with full name, title, company, and photography.
  * Interactive circular navigation controls (Next/Prev) with accessible keyboard support.
  * Synchronized indicator pills showing active review.

---

### Section 5: Structured FAQ Accordion (`#faq`)
Interactive accordion (`FaqAccordion.tsx`) addressing operational questions:
* *How do you price projects?* (Fixed milestone pricing, no surprise hourly creep).
* *Who owns the source code and IP?* (100% client-owned from Day 1).
* *How do 3 developers handle projects of this scale?* (Zero agency overhead, no account manager middlemen, direct senior engineer velocity).
* *What happens after launch?* (Handover documentation, automated test suites, optional retainer support).

---

### Section 6: Global Footer (`Footer.tsx`)
* Studio logo and mission statement.
* Direct contact channels: Email, WhatsApp, and Booking Calendar.
* Full site directory links (`Home`, `About`, `Work`, `Book`).
* Geographic location indicator and copyright statement.

---

## 4. Work Case Study Pages & Cal.com-Style Showcase

In addition to the landing page, the individual project case study pages feature an animated interactive product showcase inspired by Cal.com:

* **Routes:**
  * `/work/airvincible` — Airvincible BPO Multi-Tenant HRMS
  * `/work/ekta-enterprises` — Ekta Enterprises Compliance & Traceability
* **Architecture (`AppShowcase.tsx`):**
  * **Interactive Tabs:** Pill switcher above the browser mockup swapping active scenes (`Web app`, `Biometric Sync / COA Vault`, `Payroll / ETL`, `Audit Trail`).
  * **Dynamic Caption:** One-line scene summary updating with each tab.
  * **Dark Browser Mockup:** Window chrome, custom tab strip, URL bar (`ops.airvincible.internal`, `compliance.ektaenterprises.in`), and window buttons.
  * **Internal Layout:** 3-column app interface (Left Nav Sidebar, Main Operations Dashboard with animated SVG Donut Chart and live KPI counters, Right AI Copilot panel).
  * **Live Scripted Animation (HTML/CSS/JS only):**
    * Virtual cursor navigates across the interface.
    * Clicks branch filter button with visual press reaction.
    * Donut chart segments draw in via SVG `stroke-dashoffset`.
    * Cursor moves to AI Copilot input, types out a domain-specific question character-by-character, clicks send, and streams verified responses.
    * Auto-loops every 14.5 seconds; pauses offscreen via `IntersectionObserver`.
    * Respects `prefers-reduced-motion` for accessibility.

---

## 5. Technical Highlights & Code Hygiene

1. **Zero Layout Shifts:** Fonts and images use explicit sizing and `aspect-ratio` containers.
2. **ScrollTrigger Optimization:** GSAP animations clean up via `ctx.revert()` on route change, preventing memory leaks and style collisions.
3. **Automated Cache Hygiene:** `package.json` includes `"dev": "npm run clean && next dev"` to prevent Next.js Webpack cache collisions.
4. **Responsive Integrity:** Mobile-first responsive breakpoints (`sm`, `md`, `lg`) ensuring zero horizontal overflow on any device.

