import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AmbientBlobs from '@/components/AmbientBlobs';
import PageMotion from '@/components/PageMotion';
import BookingButton from '@/components/BookingButton';
import { PRICING_TIERS, PRICING_FOOTNOTE } from '@/config/pricing';
import { NEXA_CONFIG } from '@/config/nexa';

export const metadata: Metadata = {
  title: 'Delivery Process, Pricing & Free Consultation — Nexa Sapiens',
  description:
    'Transparent pricing, 5-step delivery process, and direct consultation booking with 3 developers who work directly with you.',
  openGraph: {
    title: 'Delivery Process, Pricing & Booking | Nexa Sapiens',
    description:
      'Transparent milestone delivery process and pricing tiers. Direct consultation with the engineers who build your software.',
  },
};

const DELIVERY_STEPS = [
  {
    step: '01',
    name: 'Discovery',
    duration: '1 week',
    description: 'Architecture audit, data flow mapping, and written specification.',
  },
  {
    step: '02',
    name: 'Architecture & Design',
    duration: '1-2 weeks',
    description: 'Schema design, system design document, and UI wireframes.',
  },
  {
    step: '03',
    name: 'Milestone Build',
    duration: '2-6 weeks',
    description: 'Weekly demo builds, source code in your Git repo, and automated tests.',
  },
  {
    step: '04',
    name: 'Integration & Testing',
    duration: '1-2 weeks',
    description: 'Hardware/ERP integration, load testing, and user acceptance testing.',
  },
  {
    step: '05',
    name: 'Handover & Warranty',
    duration: '30 days',
    description: 'Deployment to your servers, team training, and 30 days bug-fix warranty.',
  },
];

export default function BookPage() {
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
          <Header activePage="book" />

          {/* HERO SECTION */}
          <section className="relative z-10 flex min-h-[46vh] sm:min-h-[52vh] flex-col items-center justify-center text-center px-4 py-12 sm:py-20">
            {/* Eyebrow Badge */}
            <div className="hero-badge mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/40 backdrop-blur-sm px-4 py-1 text-xs sm:text-sm font-medium text-ink tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider">
                DIRECT SCHEDULING · NO INTERMEDIARIES
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[0.96] text-ink">
              Book a free consultation.
            </h1>

            {/* Subtitle */}
            <p className="hero-sub mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-muted">
              A direct conversation with 3 developers who work directly with you. We review your current operations setup, examine workflow bottlenecks, and assess feasibility.
            </p>

            {/* Big Interactive Booking Button */}
            <div className="hero-bottom mt-10 sm:mt-12 flex flex-col items-center gap-4">
              <BookingButton className="btn-pill inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-base sm:text-lg font-bold text-lavender hover:bg-black shadow-xl transition-all">
                <span>Select a 30-minute slot</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </BookingButton>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-muted">
                <span>30-minute discovery call</span>
                <span>•</span>
                <span>No sales reps</span>
                <span>•</span>
                <span>Fixed-scope proposal in 48 hours</span>
              </div>
            </div>
          </section>
        </div>

        {/* ==================== SECTION: DELIVERY PROCESS ==================== */}
        <section
          id="process"
          className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Delivery Process
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                How we take software from scope to production.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Structured phases with demonstrable milestones. You retain full code ownership at every step.
              </p>
            </div>

            {/* 5 Steps Grid */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {DELIVERY_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="reveal-slide rounded-2xl bg-lightest p-6 border border-ink/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-ink/10">
                      <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">
                        STEP {step.step}
                      </span>
                      <span className="font-mono text-[0.7rem] font-semibold rounded-md bg-ink/5 px-2 py-0.5 text-ink">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">
                      {step.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Terms Banner */}
            <div className="reveal-slide mt-10 rounded-2xl border border-ink/10 bg-lavender/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted font-bold">
                  PAYMENT TERMS
                </p>
                <p className="mt-1 font-display text-lg sm:text-xl font-bold text-ink">
                  30% kickoff · 40% milestone delivery · 30% acceptance and handover
                </p>
                <p className="text-xs sm:text-sm text-muted mt-1">
                  Payments are tied strictly to demonstrated deliverables on staging, never ambiguous hourly logs.
                </p>
              </div>
              <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs sm:text-sm font-semibold text-lavender hover:bg-black shrink-0 transition-all">
                <span>Start discovery &rarr;</span>
              </BookingButton>
            </div>
          </div>
        </section>

        {/* ==================== SECTION: PRICING ==================== */}
        <section
          id="pricing"
          className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Pricing Tiers
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Straightforward pricing for custom systems.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Clear fixed-scope packages for operations and workflow applications.
              </p>
            </div>

            {/* 4 Tiers Grid */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

            {/* Pricing Footnote */}
            <p className="reveal-slide mt-8 text-xs text-muted leading-relaxed max-w-4xl">
              * {PRICING_FOOTNOTE}
            </p>
          </div>
        </section>

        {/* ==================== SECTION: WHAT HAPPENS AFTER YOU BOOK ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Intake Checklist
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                What happens after you book.
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                A clear, predictable agenda. You talk directly with engineering partners from the start.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Step 1 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-7 border border-ink/5">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">STEP 01</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">
                  Instant Calendar Invitation
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  You will receive an automated calendar invite containing a video conference link. No back-and-forth scheduling threads.
                </p>
              </div>

              {/* Step 2 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-7 border border-ink/5">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">STEP 02</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">
                  Optional Background Notes
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  If helpful, you can share a summary of your existing spreadsheets or tools before the call. We review them in advance.
                </p>
              </div>

              {/* Step 3 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-7 border border-ink/5">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">STEP 03</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">
                  30-Minute Developer Discussion
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  We discuss your current bottlenecks, team workflows, and technical constraints directly with 3 developers who work directly with you.
                </p>
              </div>

              {/* Step 4 */}
              <div className="reveal-slide rounded-2xl bg-lightest p-6 sm:p-7 border border-ink/5">
                <span className="font-mono text-xs font-bold text-ink/40 tracking-wider">STEP 04</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-ink">
                  Written Feasibility Summary
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  Within 48 hours of our call, we provide a concise functional summary outlining architecture, estimated milestones, and fixed costs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION: WHAT TO PREPARE ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Session Checklist
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                What to prepare for the consultation
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                You do not need to prepare a formal technical specification. Having clarity on these operational realities ensures an efficient session:
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Item 1 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  1
                </div>
                <h3 className="font-display text-xl font-bold text-ink">The operational breakdown</h3>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  What specific task or process currently causes errors, delays, or excessive manual oversight? (e.g., &ldquo;Shift rosters don&rsquo;t match payroll hours&rdquo; or &ldquo;Audit preparation takes multiple business days&rdquo;).
                </p>
              </div>

              {/* Item 2 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  2
                </div>
                <h3 className="font-display text-xl font-bold text-ink">Users, roles &amp; permissions</h3>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  Who interacts with the system, and who approves records? (e.g., &ldquo;Branch employees submit logs, supervisors verify, and head office finance approves&rdquo;).
                </p>
              </div>

              {/* Item 3 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  3
                </div>
                <h3 className="font-display text-xl font-bold text-ink">Existing spreadsheets &amp; files</h3>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  An overview of the Excel files, paper manifests, or off-the-shelf SaaS tools currently used as workarounds.
                </p>
              </div>

              {/* Item 4 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  4
                </div>
                <h3 className="font-display text-xl font-bold text-ink">Target timeline &amp; constraints</h3>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  When does your team need working software in staging? Are there existing databases or APIs that must remain connected?
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION: DIRECT CONTACT (CONDITIONAL) ==================== */}
        {NEXA_CONFIG.PUBLIC_EMAIL && (
          <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-12 sm:py-16 border border-ink/5 shadow-sm">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">DIRECT INQUIRIES</span>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">
                  Prefer writing to us first?
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Send an overview of your systems directly to our developers. We reply within one business day.
                </p>
              </div>
              <a
                href={`mailto:${NEXA_CONFIG.PUBLIC_EMAIL}`}
                className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lavender hover:bg-black shrink-0 transition-all"
              >
                <span>{NEXA_CONFIG.PUBLIC_EMAIL} &rarr;</span>
              </a>
            </div>
          </section>
        )}

        {/* ==================== FOOTER ==================== */}
        <Footer />
      </div>
    </>
  );
}
