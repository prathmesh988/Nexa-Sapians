import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AmbientBlobs from '@/components/AmbientBlobs';
import TestimonialSlider from '@/components/TestimonialSlider';
import FaqAccordion from '@/components/FaqAccordion';
import PageMotion from '@/components/PageMotion';
import BookingButton from '@/components/BookingButton';
import { NEXA_CONFIG } from '@/config/nexa';
import { PRICING_TIERS, PRICING_FOOTNOTE } from '@/config/pricing';

export default function HomePage() {
  const sectors = [
    'BPO',
    'FMCG',
    'Distribution',
    'Manufacturing',
    ...(NEXA_CONFIG.SHOW_CLIENT_NAMES ? ['Airvincible', 'Ekta Enterprises'] : []),
  ];

  return (
    <>
      <PageMotion enableParallax={true} />

      {/* Page Margin Wrapper */}
      <div className="relative p-2.5 sm:p-4 md:p-5 max-w-[1720px] mx-auto">
        {/* ==================== TOP CONTAINER (HERO + ABOUT + MARQUEE) ==================== */}
        <div
          id="top"
          className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender p-4 sm:p-7 md:p-10 shadow-sm border border-ink/5"
        >
          <AmbientBlobs />
          <Header activePage="home" />

          {/* HERO SECTION */}
          <section className="relative z-10 flex min-h-[58vh] sm:min-h-[66vh] md:min-h-[70vh] flex-col items-center justify-center text-center px-4 py-12 sm:py-20">
            {/* Eyebrow Badge */}
            <div className="hero-badge mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/40 backdrop-blur-sm px-4 py-1 text-xs sm:text-sm font-medium text-ink tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider">
                3-DEVELOPER CUSTOM SOFTWARE STUDIO · INDIA
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-ink">
              Built to run operations &amp;<br />designed to stay reliable
            </h1>

            {/* Subtitle */}
            <p className="hero-sub mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-muted">
              Nexa Sapiens builds custom internal operations platforms, multi-tenant HRMS, and data pipelines for mid-sized BPOs, manufacturers, and distributors. Plain writing, predictable delivery, and 3 developers who work directly with you.
            </p>

            {/* Hero Bottom Bar */}
            <div className="hero-bottom mt-12 sm:mt-16 w-full max-w-5xl flex items-center justify-between gap-4 pt-6 border-t border-ink/10 text-xs sm:text-sm font-medium text-ink">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center rounded-md border border-ink/40 bg-white/30 px-2.5 py-1 font-semibold text-ink">
                  3 Developers
                </span>
                {NEXA_CONFIG.AVAILABILITY_TEXT && (
                  <span className="text-ink/80 hidden sm:inline">
                    {NEXA_CONFIG.AVAILABILITY_TEXT}
                  </span>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3">
                <BookingButton className="inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/30 backdrop-blur-xs px-3.5 py-1 text-xs sm:text-sm font-medium text-ink hover:bg-white/60 transition-colors">
                  <span>Book consultation</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </BookingButton>
              </div>
            </div>
          </section>

          {/* ABOUT SECTION (INTEGRATED STUDIO PROFILE) */}
          <section id="about" className="relative z-10 px-2 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24 border-t border-ink/10">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
              {/* Left Label */}
              <div className="reveal-slide">
                <p className="flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                  <span className="inline-block h-2 w-2 rounded-full bg-ink" />
                  Studio Profile · India
                </p>
              </div>

              {/* Right Content */}
              <div className="space-y-6 sm:space-y-8">
                <h2 className="reveal-slide font-display text-2xl sm:text-4xl md:text-[2.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
                  A developer team dedicated to operations and workflow software.
                </h2>
                <p className="reveal-slide text-base sm:text-lg md:text-xl leading-relaxed text-muted">
                  We work directly with founders, COOs, and HR leaders on the core systems that drive daily operations: custom multi-tenant HRMS, compliance platforms, and automated data pipelines.
                </p>
                <p className="reveal-slide text-base sm:text-lg md:text-xl leading-relaxed text-muted">
                  You communicate directly with 3 developers who work directly with you, designing the database and writing the code.
                </p>

                {/* Interactive Numbered Rows (01, 02, 03) */}
                <div className="reveal-slide pt-6 sm:pt-8 flex flex-col divide-y divide-ink/10">
                  <Link
                    href="/work"
                    className="about-link group flex items-center justify-between py-4 sm:py-5 px-3 rounded-[0.85rem] text-ink hover:text-black"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-sm sm:text-base text-ink/50 group-hover:text-ink font-semibold transition-colors">
                        (01)
                      </span>
                      <span className="font-display text-lg sm:text-2xl font-medium">See selected work</span>
                    </span>
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M10 6v2h12.59L6 24.59L7.41 26L24 9.41V22h2V6z" />
                      </svg>
                    </span>
                  </Link>

                  <Link
                    href="/book"
                    className="about-link group flex items-center justify-between py-4 sm:py-5 px-3 rounded-[0.85rem] text-ink hover:text-black"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-sm sm:text-base text-ink/50 group-hover:text-ink font-semibold transition-colors">
                        (02)
                      </span>
                      <span className="font-display text-lg sm:text-2xl font-medium">Delivery process &amp; pricing</span>
                    </span>
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M10 6v2h12.59L6 24.59L7.41 26L24 9.41V22h2V6z" />
                      </svg>
                    </span>
                  </Link>

                  <div className="about-link group flex items-center justify-between py-4 sm:py-5 px-3 rounded-[0.85rem] text-ink hover:text-black">
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-sm sm:text-base text-ink/50 group-hover:text-ink font-semibold transition-colors">
                        (03)
                      </span>
                      <BookingButton className="font-display text-lg sm:text-2xl font-medium text-left">
                        <span>Book a free consultation</span>
                      </BookingButton>
                    </span>
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M10 6v2h12.59L6 24.59L7.41 26L24 9.41V22h2V6z" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PLAIN TEXT SECTORS MARQUEE (A11) */}
          <div className="relative z-10 pt-10 pb-6 border-t border-ink/10 marquee-container overflow-hidden">
            {/* Edge Gradient Fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-lavender to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-lavender to-transparent z-10" />

            <div className="marquee-track flex items-center gap-8 sm:gap-14 opacity-80 hover:opacity-100 transition-opacity">
              {/* Loop 1 */}
              <div className="flex items-center gap-8 sm:gap-14 shrink-0">
                {sectors.map((sector, i) => (
                  <div key={`s1-${i}`} className="flex items-center gap-8 sm:gap-14">
                    <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink/75 uppercase whitespace-nowrap">
                      {sector}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-ink/30" />
                  </div>
                ))}
              </div>
              {/* Loop 2 (Duplicate for seamless continuous scroll) */}
              <div className="flex items-center gap-8 sm:gap-14 shrink-0">
                {sectors.map((sector, i) => (
                  <div key={`s2-${i}`} className="flex items-center gap-8 sm:gap-14">
                    <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink/75 uppercase whitespace-nowrap">
                      {sector}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-ink/30" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ==================== SELECTED WORK / CASE STUDIES (A1 & A2) ==================== */}
        <section id="work" className="py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="max-w-2xl">
            <h2 className="reveal-slide font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink">
              What we built and what changed.
            </h2>
            <p className="reveal-slide mt-4 text-base sm:text-xl text-muted leading-relaxed">
              We lead with the operational failure and the tangible outcome. Technical stack details support the solution, not the other way around.
            </p>
          </div>

          {/* Asymmetrical 2-Column Grid for the 2 real case studies */}
          <div className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-12 items-start">
            {/* Project 1: Airvincible (Left, offset lower) */}
            <div className="md:col-span-5 md:mt-20 reveal-slide">
              <div className="parallax-card-left will-change-transform">
                <div className="project-card">
                  <Link href="/work/airvincible" className="group block">
                    <div className="relative overflow-hidden rounded-[1.25rem] aspect-[4/5] bg-ink/5 shadow-md">
                      <img
                        src="/images/work/jinbo.webp"
                        alt="Airvincible Multi-tenant HRMS"
                        className="project-card-img absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Overlay Hover Badge */}
                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-ink/60 to-transparent">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg">
                          Read full case study
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-0.5 text-xs font-medium text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-ink/40" /> Multi-Tenant HRMS &amp; Payroll
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-ink group-hover:text-ink/80 transition-colors">
                      Airvincible: Multi-tenant HRMS
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      BPO operations platform for attendance, shift management, leave approvals, and automated payroll calculations.
                    </p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Project 2: Ekta Enterprises (Right, top-aligned) */}
            <div className="md:col-span-7 reveal-slide">
              <div className="parallax-card-right will-change-transform">
                <div className="project-card">
                  <Link href="/work/ekta-enterprises" className="group block">
                    <div className="relative overflow-hidden rounded-[1.25rem] aspect-[16/10] bg-ink/5 shadow-md">
                      <img
                        src="/images/work/huisarts.webp"
                        alt="Ekta Enterprises Compliance Platform"
                        className="project-card-img absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Overlay Hover Badge */}
                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-ink/60 to-transparent">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg">
                          Read full case study
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-0.5 text-xs font-medium text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-ink/40" /> Compliance &amp; Operations Platform
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-ink group-hover:text-ink/80 transition-colors">
                      Ekta Enterprises: Compliance and operations platform
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      FMCG compliance management, batch records, supplier hierarchy, and audit trails.
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION: WHY CHOOSE US (B1) ==================== */}
        <section
          id="why"
          className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Why Choose Us
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Built around your operations, not generic templates.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Why mid-sized operations leaders partner with our 3-developer studio over traditional agencies or off-the-shelf software.
              </p>
            </div>

            {/* 2x2 Grid */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Point 1 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  01
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Built for your exact workflows (not generic SaaS)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Off-the-shelf software forces you to change how your team works. We model custom applications around your real approval hierarchies, shifts, and data flows.
                </p>
              </div>

              {/* Point 2 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  02
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Direct access to the developers building your software (no account managers)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  You speak directly to 3 developers who work directly with you. No sales handoffs, no middle management, and no distorted messages.
                </p>
              </div>

              {/* Point 3 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  03
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Production-tested architecture (runs on your infrastructure, full source code ownership)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Your platform runs on your cloud or servers. You own 100% of the custom source code, schemas, and configurations from day one.
                </p>
              </div>

              {/* Point 4 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  04
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Predictable milestone delivery (clear deliverables, weekly staging demos, no surprise scope)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Every phase has a written specification and fixed deliverable. You see working software on staging every week before releasing milestone payments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SERVICES SECTION / WHAT WE DO (A9) ==================== */}
        <section
          id="services"
          className="my-10 relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 py-16 sm:py-24 md:py-32 border border-ink/5"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
            {/* Left Column: Eyebrow + CTA */}
            <div className="flex flex-col justify-between gap-8 reveal-slide">
              <div>
                <p className="flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  Capabilities &amp; Scope
                </p>
              </div>
              <div>
                <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lavender hover:bg-black transition-all">
                  <span>Book consultation &rarr;</span>
                </BookingButton>
              </div>
            </div>

            {/* Right Column: Heading + 2x2 Services Grid */}
            <div>
              <h2 className="reveal-slide font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink">
                What we do &amp; how we deliver
              </h2>
              <p className="reveal-slide mt-4 max-w-xl text-base sm:text-xl text-muted leading-relaxed">
                Engineering custom platforms for operations-heavy mid-sized businesses. Fixed milestones, automated regression test suites, and direct access to 3 developers.
              </p>

              {/* 2x2 Service Cards Grid */}
              <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Card 1: Internal Operations Platforms */}
                <div className="service-card reveal-slide rounded-2xl bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-lg border border-ink/5">
                  <div className="w-12 h-12 mb-6">
                    <img src="/images/services/shape-1.svg" alt="Operations Platforms" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    Internal Operations Platforms
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                    Custom software replacing spreadsheet sprawl and manual reconciliations. Tailored specifically around your real team workflows and approval hierarchies.
                  </p>
                </div>

                {/* Card 2: Multi-Tenant HRMS & Payroll (A9 rewording) */}
                <div className="service-card reveal-slide rounded-2xl bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-lg border border-ink/5">
                  <div className="w-12 h-12 mb-6">
                    <img src="/images/services/shape-2.svg" alt="HRMS & Payroll" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    Multi-Tenant HRMS &amp; Payroll
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                    attendance, shift rules, leave and payroll workflows.
                  </p>
                </div>

                {/* Card 3: Data Pipelines & Integration */}
                <div className="service-card reveal-slide rounded-2xl bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-lg border border-ink/5">
                  <div className="w-12 h-12 mb-6">
                    <img src="/images/services/shape-3.svg" alt="Data Pipelines" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    Data Pipelines &amp; Sync
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                    Reliable bridges between on-prem databases, third-party logistics APIs, and modern dashboards. Scheduled runs with automatic anomaly alerts.
                  </p>
                </div>

                {/* Card 4: End-to-End Delivery Package (A9 rewording) */}
                <div className="service-card reveal-slide rounded-2xl bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-lg border border-ink/5">
                  <div className="w-12 h-12 mb-6">
                    <img src="/images/services/shape-4-licht.svg" alt="The full package" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    The Complete Delivery Package
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                    From written scope to production launch. SQL database architecture, working demo milestones, automated tests, and 30-day post-launch warranty support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION: DELIVERY PROCESS PREVIEW (B2) ==================== */}
        <section id="process" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-ink/10">
            <div>
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Delivery Process
              </p>
              <h2 className="reveal-slide mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                5 steps from scope to production
              </h2>
            </div>
            <Link
              href="/book#process"
              className="reveal-slide inline-flex items-center gap-2 font-semibold text-ink hover:underline shrink-0"
            >
              <span>See full delivery details</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { num: '01', title: 'Discovery', time: '1 week', desc: 'Architecture audit, data flow mapping, written specification.' },
              { num: '02', title: 'Architecture & Design', time: '1-2 weeks', desc: 'Schema design, system design document, UI wireframes.' },
              { num: '03', title: 'Milestone Build', time: '2-6 weeks', desc: 'Weekly demo builds, source code in your Git repo, automated tests.' },
              { num: '04', title: 'Integration & Testing', time: '1-2 weeks', desc: 'Hardware/ERP integration, load testing, user acceptance testing.' },
              { num: '05', title: 'Handover & Warranty', time: '30 days', desc: 'Deployment to your servers, team training, 30 days bug-fix warranty.' },
            ].map((step) => (
              <div key={step.num} className="reveal-slide rounded-2xl bg-white p-6 border border-ink/5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-ink/10">
                    <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">STEP {step.num}</span>
                    <span className="font-mono text-[0.7rem] font-semibold rounded-md bg-ink/5 px-2 py-0.5 text-ink">{step.time}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Payment Terms Banner */}
          <div className="reveal-slide mt-8 rounded-2xl border border-ink/10 bg-lavender/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted font-bold">
                PAYMENT TERMS
              </p>
              <p className="mt-1 font-display text-lg sm:text-xl font-bold text-ink">
                30% kickoff · 40% milestone delivery · 30% acceptance and handover
              </p>
            </div>
            <Link
              href="/book"
              className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs sm:text-sm font-semibold text-lavender hover:bg-black shrink-0 transition-all"
            >
              <span>Explore process &rarr;</span>
            </Link>
          </div>
        </section>

        {/* ==================== SECTION: TECH STACK (B3) ==================== */}
        <section id="stack" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto scroll-mt-20">
          <div className="max-w-2xl">
            <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
              <span className="h-2 w-2 rounded-full bg-ink" />
              Technologies
            </p>
            <h2 className="reveal-slide mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              Production-tested stack
            </h2>
            <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
              We build with dependable, well-documented technologies that run on your own infrastructure with zero proprietary lock-in.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                category: 'Frontend',
                items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
              },
              {
                category: 'Backend',
                items: ['Node.js', 'Express', 'Python', 'REST APIs'],
              },
              {
                category: 'Databases',
                items: ['PostgreSQL', 'MongoDB', 'Redis'],
              },
              {
                category: 'Integrations',
                items: ['Biometric hardware (ZKTeco, eSSL)', 'ERP systems', 'WhatsApp Business API'],
              },
              {
                category: 'Deployment',
                items: ['Docker', 'AWS', 'DigitalOcean', 'Linux VPS'],
              },
            ].map((grp) => (
              <div key={grp.category} className="reveal-slide rounded-2xl bg-white p-6 border border-ink/5 shadow-xs">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-ink/40">
                  {grp.category}
                </span>
                <ul className="mt-4 space-y-2">
                  {grp.items.map((tech, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm font-medium text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink/30" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== SECTION: PRICING PREVIEW (B4) ==================== */}
        <section
          id="pricing"
          className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-ink/10">
              <div>
                <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  Pricing Tiers
                </p>
                <h2 className="reveal-slide mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                  Predictable, transparent investment
                </h2>
                <p className="reveal-slide mt-3 text-base sm:text-lg text-muted">
                  Clear starting packages for custom operations software.
                </p>
              </div>
              <Link
                href="/book#pricing"
                className="reveal-slide inline-flex items-center gap-2 font-semibold text-ink hover:underline shrink-0"
              >
                <span>View full pricing guide</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`reveal-slide rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    tier.recommended
                      ? 'bg-ink text-lavender shadow-xl border-2 border-ink'
                      : 'bg-white text-ink border border-ink/5 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-3">
                      <span
                        className={`font-mono text-xs uppercase tracking-wider font-bold ${
                          tier.recommended ? 'text-lavender/60' : 'text-muted'
                        }`}
                      >
                        {tier.name}
                      </span>
                      {tier.recommended && (
                        <span className="font-mono text-[0.7rem] uppercase tracking-wider font-bold rounded-full bg-lavender text-ink px-2.5 py-0.5">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="mt-2">
                      <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                        {tier.price}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 text-xs sm:text-sm">
                      {tier.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${
                              tier.recommended ? 'bg-lavender' : 'bg-ink'
                            }`}
                          />
                          <span className={tier.recommended ? 'text-lavender/90' : 'text-muted'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-current/10">
                    <BookingButton
                      className={`btn-pill w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm font-semibold transition-all ${
                        tier.recommended
                          ? 'bg-lavender text-ink hover:bg-white'
                          : 'bg-ink text-lavender hover:bg-black'
                      }`}
                    >
                      <span>{tier.buttonText} &rarr;</span>
                    </BookingButton>
                  </div>
                </div>
              ))}
            </div>

            <p className="reveal-slide mt-8 text-xs text-muted leading-relaxed max-w-4xl">
              * {PRICING_FOOTNOTE}
            </p>
          </div>
        </section>

        {/* ==================== TESTIMONIAL SECTION ==================== */}
        <section className="testimonial-section relative my-16 sm:my-28 overflow-hidden py-12 sm:py-20">
          {/* Subtle Wave Backdrop Marquee */}
          <div className="absolute inset-0 flex items-center pointer-events-none opacity-25 overflow-hidden">
            <div className="marquee-wave-track flex items-center">
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
            </div>
          </div>

          <TestimonialSlider />
        </section>

        {/* ==================== FAQ SECTION ==================== */}
        <section id="faq" className="py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-24">
            {/* Left Column (Sticky Intro) */}
            <div className="lg:sticky lg:top-28 self-start reveal-slide">
              <p className="flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Questions
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Clear answers for skeptical leaders evaluating technical partners. Have a question not listed here?
              </p>
              <div className="mt-6">
                <BookingButton className="inline-flex items-center gap-2 font-semibold text-ink hover:underline">
                  <span>Schedule a consultation &rarr;</span>
                </BookingButton>
              </div>
            </div>

            {/* Right Column (Accordion List) */}
            <FaqAccordion />
          </div>
        </section>

        {/* ==================== SECTION: FINAL BOOK CTA (B5) ==================== */}
        <section id="book" className="my-16 sm:my-28 max-w-7xl mx-auto px-4 sm:px-8 scroll-mt-20">
          <div className="rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-ink p-8 sm:p-16 md:p-20 text-lavender shadow-2xl border border-white/10 reveal-slide text-center">
            <span className="font-mono text-xs uppercase tracking-wider text-lavender/60">
              DIRECT 3-DEVELOPER TEAM
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
              Ready to automate your operations?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-lavender/75 leading-relaxed">
              Book a 30-minute discovery call to discuss your workflows, timeline, and budget directly with 3 developers who work directly with you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-lavender px-8 py-4 text-base font-bold text-ink hover:bg-white shadow-xl transition-all">
                <span>Book a free consultation &rarr;</span>
              </BookingButton>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-lavender/60">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                No sales reps
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Direct developer conversation
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Fixed-scope proposal in 48 hours
              </span>
            </div>
          </div>
        </section>

        {/* ==================== FOOTER ==================== */}
        <Footer />
      </div>
    </>
  );
}
