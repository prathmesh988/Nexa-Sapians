import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AmbientBlobs from '@/components/AmbientBlobs';
import PageMotion from '@/components/PageMotion';
import BookingButton from '@/components/BookingButton';

export const metadata: Metadata = {
  title: 'About Nexa Sapiens — 3-Developer Custom Software Studio in India',
  description:
    'Nexa Sapiens is a custom software studio in India. Learn about our delivery model: written scope, fortnightly milestones, and automated regression testing.',
  openGraph: {
    title: 'About Nexa Sapiens | 3-Developer Studio',
    description:
      'How we deliver custom operations software: written scope, fortnightly milestones, automated tests, and direct developer communication.',
  },
};

export default function AboutPage() {
  return (
    <>
      <PageMotion />

      {/* Page Margin Wrapper */}
      <div className="relative p-2.5 sm:p-4 md:p-5 max-w-[1720px] mx-auto">
        {/* ==================== TOP CONTAINER (HEADER + HERO) ==================== */}
        <div
          id="top"
          className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender p-4 sm:p-7 md:p-10 shadow-sm border border-ink/5"
        >
          <AmbientBlobs />
          <Header activePage="about" />

          {/* HERO SECTION */}
          <section className="relative z-10 flex min-h-[46vh] sm:min-h-[52vh] flex-col items-center justify-center text-center px-4 py-12 sm:py-20">
            {/* Eyebrow Badge */}
            <div className="hero-badge mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/40 backdrop-blur-sm px-4 py-1 text-xs sm:text-sm font-medium text-ink tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider">ABOUT OUR STUDIO · INDIA</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[0.96] text-ink">
              We are 3 developers who work directly with you.
            </h1>

            {/* Subtitle */}
            <p className="hero-sub mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-muted">
              Nexa Sapiens is a custom software studio based in India. We engineer internal tools for mid-market operations leaders who value reliable delivery, direct collaboration, and production-tested systems.
            </p>

            {/* Bottom Bar */}
            <div className="hero-bottom mt-10 sm:mt-14 w-full max-w-4xl flex items-center justify-between gap-4 pt-6 border-t border-ink/10 text-xs sm:text-sm font-medium text-ink">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center rounded-md border border-ink/40 bg-white/30 px-2.5 py-1 font-semibold text-ink">
                  3 Developers
                </span>
                <span className="text-ink/80 hidden sm:inline">Direct communication · No intermediaries</span>
              </div>
              <Link href="/book" className="inline-flex items-center gap-1.5 font-semibold hover:underline">
                <span>Delivery process &amp; pricing &rarr;</span>
              </Link>
            </div>
          </section>
        </div>

        {/* ==================== SECTION 1: WHAT WE BUILD ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Scope of Work
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                What we build.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                We design and construct internal business platforms that replace manual spreadsheets, paper forms, and fragile workarounds.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Card 1 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5 hover:border-ink/15 transition-all">
                <div className="w-12 h-12 mb-6">
                  <img src="/images/services/shape-1.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Multi-Tenant HRMS</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  Role-based department controls, shift capture, leave sign-offs, and payroll engines tailored to custom employment regulations and shift differentials.
                </p>
              </div>

              {/* Card 2 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5 hover:border-ink/15 transition-all">
                <div className="w-12 h-12 mb-6">
                  <img src="/images/services/shape-2.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Compliance &amp; Traceability</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  Lot/batch tracking, supplier certification records, and immutable audit logging for regulatory reviews, quality checks, and vendor audits.
                </p>
              </div>

              {/* Card 3 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5 hover:border-ink/15 transition-all">
                <div className="w-12 h-12 mb-6">
                  <img src="/images/services/shape-3.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Data Integration &amp; Migration</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  Cleansing, restructuring, and validating unindexed legacy files, Excel sheets, and disconnected databases into clean, normalized relational schemas.
                </p>
              </div>

              {/* Card 4 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5 hover:border-ink/15 transition-all">
                <div className="w-12 h-12 mb-6">
                  <img src="/images/services/shape-4-licht.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Operations Consoles</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  Dispatch consoles, team roster verification, approval sign-offs, and automated reconciliation against business records.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 2: HOW PROJECTS ARE DELIVERED ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Methodology
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                How projects are delivered.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Engineered to eliminate surprises for non-technical leadership. We prioritize working software over presentations.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Step 1 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-7 border border-ink/5 shadow-sm">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">01 · SPECIFICATION</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">Plain-language functional specs</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  Before writing code, we draft a functional specification in plain English detailing every database schema, state transition, and user permission.
                </p>
              </div>

              {/* Step 2 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-7 border border-ink/5 shadow-sm">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">02 · STAGING</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">Demonstrable weekly progress</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  We deploy working software to a staging URL regularly for your review, ensuring complete visibility into the build.
                </p>
              </div>

              {/* Step 3 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-7 border border-ink/5 shadow-sm">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">03 · VERIFICATION</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">Automated regression testing</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  Critical business calculations run through automated integration test suites on every code commit. Existing functionality never breaks silently.
                </p>
              </div>

              {/* Step 4 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-7 border border-ink/5 shadow-sm">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">04 · REDUNDANCY</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">Direct collaboration</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  You work directly with 3 developers who review every pull request and understand your complete architecture.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 3: COMMERCIAL MODEL ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Terms &amp; Structure
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Our commercial model.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                We keep our studio focused to ensure high quality and direct alignment. We do not subcontract core code.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Model 1 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1 font-mono text-xs text-muted mb-4">
                  COMMUNICATION
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">Direct Access</h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Your team talks directly to 3 developers who work directly with you via scheduled video calls and direct messaging.
                </p>
              </div>

              {/* Model 2 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1 font-mono text-xs text-muted mb-4">
                  BILLING
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">Milestone Payments</h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Commercial terms are linked to verified working software delivered at agreed milestones, not ambiguous hours billed. Invoices trigger only after your acceptance sign-off.
                </p>
              </div>

              {/* Model 3 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-8 border border-ink/5">
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1 font-mono text-xs text-muted mb-4">
                  INTELLECTUAL PROPERTY
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">Full Ownership</h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  All source code, technical documentation, schemas, and deployment assets belong entirely to your company upon final milestone payment. You retain zero proprietary vendor lock-in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 4: THE 3-DEVELOPER STUDIO & WORKSPACE ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Studio Profile
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                The 3-developer studio.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                We operate as a compact 3-developer studio based in India. We specialize in operational software architecture, relational data models, and enterprise workflow integrity.
              </p>
            </div>

            {/* Template Photo Slot */}
            <div className="reveal-slide mt-12 rounded-2xl overflow-hidden border border-ink/10 aspect-[16/9] relative bg-gradient-to-br from-[#fde2e4] via-[#fae1dd] to-[#fcd5ce] p-8 sm:p-14 flex items-center justify-center">
              <div className="max-w-md text-center p-6 sm:p-8 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-white/60">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-600">
                  Reserved Workspace Slot
                </span>
                <h4 className="mt-2 font-display text-xl font-bold text-ink">Nexa Sapiens Engineering Lab</h4>
                <p className="mt-2 text-xs sm:text-sm text-muted">
                  Reserved slot for owner-supplied workspace photo. No stock photography of pretend people is ever used.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 5: CTA BANNER ==================== */}
        <section className="relative my-16 sm:my-28 overflow-hidden py-12">
          {/* Wave Backdrop */}
          <div className="absolute inset-0 flex items-center pointer-events-none opacity-25 overflow-hidden">
            <div className="marquee-wave-track flex items-center">
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
            </div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <div className="rounded-[1.75rem] sm:rounded-[2.25rem] bg-ink p-8 sm:p-14 text-lavender shadow-2xl border border-white/10 reveal-slide text-center">
              <span className="font-mono text-xs uppercase tracking-wider text-lavender/60">NEXT STEPS</span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white">
                Ready to review your software requirements?
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-lavender/70 leading-relaxed">
                Book a 30-minute introductory call. We will review your current technical setup, evaluate operational bottlenecks, and explain how we would structure your solution.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-lavender px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white transition-all">
                  <span>Book a free consultation &rarr;</span>
                </BookingButton>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-lavender/30 px-6 py-3.5 text-sm font-semibold text-lavender hover:bg-lavender/10 transition-all"
                >
                  <span>See selected work</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FOOTER ==================== */}
        <Footer />
      </div>
    </>
  );
}
