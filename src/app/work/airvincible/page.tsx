import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AmbientBlobs from '@/components/AmbientBlobs';
import PageMotion from '@/components/PageMotion';
import AppShowcase from '@/components/AppShowcase';
import BookingButton from '@/components/BookingButton';
import { airvincibleShowcaseConfig } from '@/config/showcaseConfig';
import { TESTIMONIALS } from '@/data/testimonials';

export const metadata: Metadata = {
  title: 'Airvincible: Multi-tenant HRMS — Nexa Sapiens',
  description:
    'BPO operations platform for attendance, shift management, leave approvals, and automated payroll calculations.',
  openGraph: {
    title: 'Airvincible: Multi-tenant HRMS | Nexa Sapiens',
    description:
      'BPO operations platform for attendance, shift management, leave approvals, and automated payroll calculations.',
    type: 'article',
  },
};

export default function AirvinciblePage() {
  const testimonial = TESTIMONIALS[0];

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
          <Header activePage="work" />

          {/* CASE STUDY HERO: TWO COLUMNS (INTRO LEFT, SHOWCASE RIGHT; STACKED ON MOBILE) */}
          <section className="relative z-10 px-2 sm:px-4 md:px-6 pt-6 sm:pt-10 pb-8 sm:pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
              {/* LEFT COLUMN: INTRO CONTENT */}
              <div className="lg:col-span-5 flex flex-col justify-center text-left">
                {/* Eyebrow Badge */}
                <div className="hero-badge mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/40 backdrop-blur-sm px-3.5 py-1 text-xs sm:text-sm font-medium text-ink tracking-tight w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    CASE STUDY · BPO WORKFORCE · MULTI-TENANT
                  </span>
                </div>

                {/* Project Name & One-line Value Prop */}
                <h1 className="hero-title font-display text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
                  Airvincible: Multi-tenant HRMS
                </h1>

                {/* Approved Description */}
                <p className="hero-sub mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-muted">
                  BPO operations platform for attendance, shift management, leave approvals, and automated payroll calculations.
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
                  <BookingButton
                    className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-xs sm:text-sm font-semibold text-lavender hover:bg-ink/90 transition-all shadow-md"
                  >
                    <span>Book consultation &rarr;</span>
                  </BookingButton>
                  <a
                    href="#breakdown"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white/40 px-5 py-3.5 text-xs sm:text-sm font-semibold text-ink hover:bg-white/80 transition-all"
                  >
                    <span>Explore solution &darr;</span>
                  </a>
                </div>

                {/* Project Metadata Strip */}
                <div className="hero-bottom mt-8 pt-6 border-t border-ink/10 flex flex-wrap items-center gap-2 text-xs font-mono text-ink/80">
                  <span className="rounded-md border border-ink/20 bg-white/40 px-2.5 py-1">
                    Client: Airvincible (BPO)
                  </span>
                  <span className="rounded-md border border-ink/20 bg-white/40 px-2.5 py-1">
                    Status: Result pending client sign-off
                  </span>
                  <Link href="/work" className="inline-flex items-center gap-1 font-sans font-semibold text-ink hover:underline ml-1">
                    &larr; All work
                  </Link>
                </div>
              </div>

              {/* RIGHT COLUMN: THE ANIMATED SHOWCASE */}
              <div className="lg:col-span-7 w-full overflow-hidden">
                <AppShowcase config={airvincibleShowcaseConfig} />
              </div>
            </div>
          </section>
        </div>

        {/* ==================== SECTION 1: OPERATIONAL PROBLEM ==================== */}
        <section id="breakdown" className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Operational Problem
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Fragmented attendance systems and manual payroll reconciliation
              </h2>
              <p className="reveal-slide mt-6 text-base sm:text-xl text-muted leading-relaxed">
                The BPO operated multiple shifts with complex overtime rules, leave policies, and attendance tracking spread across fragmented systems and manual spreadsheets. Shift scheduling and payroll calculations required significant manual reconciliation each month.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 2: WHAT WE BUILT ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Solution
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                What we built
              </h2>
              <p className="reveal-slide mt-4 text-base sm:text-lg text-muted leading-relaxed">
                A custom multi-tenant platform tailored specifically to the client&rsquo;s shift rules and approval workflows.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Point 1 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  01
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Role-Based Multi-Tenant HRMS
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Multi-tenant HRMS web application with role-based access for admins, managers, and employees.
                </p>
              </div>

              {/* Point 2 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  02
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Automated Shift &amp; Overtime Rules
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Shift management module with automated overtime calculation based on defined business rules.
                </p>
              </div>

              {/* Point 3 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  03
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Leave &amp; Approval Workflows
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Leave request and approval workflows with manager sign-off chains and audit logging.
                </p>
              </div>

              {/* Point 4 */}
              <div className="reveal-slide rounded-2xl bg-white p-6 sm:p-8 border border-ink/5 shadow-sm">
                <div className="w-10 h-10 mb-4 rounded-xl bg-ink/5 flex items-center justify-center font-mono font-bold text-ink">
                  04
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Automated Payroll Calculation
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Automated payroll calculation engine exporting monthly salary register summaries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 3: RESULTS & CLIENT FEEDBACK ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-white px-6 sm:px-12 md:px-16 py-16 sm:py-24 border border-ink/5 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <p className="reveal-slide flex items-center gap-2 text-sm sm:text-base font-semibold tracking-wider text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-ink" />
                Results
              </p>
              <h2 className="reveal-slide mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Outcome &amp; Verification
              </h2>
            </div>

            <div className="mt-8 rounded-2xl border border-ink/10 bg-lightest p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase text-ink/70">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Sign-Off Status
              </div>
              <p className="mt-3 text-base sm:text-lg font-medium text-ink">
                Result pending client sign-off
              </p>
              <p className="mt-1 text-xs text-muted">
                Per studio guidelines, verified metric figures and percentages will be published upon client sign-off.
              </p>
            </div>

            {/* Testimonial Placeholder */}
            {testimonial && (
              <div className="mt-8 rounded-2xl border border-ink/10 bg-lavender/40 p-6 sm:p-8">
                <p className="font-display text-lg sm:text-xl font-medium text-ink italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-ink text-lavender flex items-center justify-center font-bold text-xs">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{testimonial.name}</p>
                    <p className="text-xs text-muted">{testimonial.role} · {testimonial.company}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ==================== SECTION 4: TECHNOLOGIES DEPLOYED ==================== */}
        <section className="my-10 rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-lavender px-6 sm:px-12 md:px-16 py-12 sm:py-16 border border-ink/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="reveal-slide font-display text-2xl sm:text-3xl font-bold text-ink">
              Technologies deployed for this system
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-ink border border-ink/5 shadow-xs">
                React
              </span>
              <span className="rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-ink border border-ink/5 shadow-xs">
                Node.js
              </span>
              <span className="rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-ink border border-ink/5 shadow-xs">
                Salesforce
              </span>
            </div>
          </div>
        </section>

        {/* ==================== CTA BANNER ==================== */}
        <section className="relative my-16 sm:my-28 overflow-hidden py-12">
          <div className="absolute inset-0 flex items-center pointer-events-none opacity-25 overflow-hidden">
            <div className="marquee-wave-track flex items-center">
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
              <img src="/images/shape-band.svg" alt="" className="h-44 sm:h-64 w-auto shrink-0" />
            </div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <div className="rounded-[1.75rem] sm:rounded-[2.25rem] bg-ink p-8 sm:p-14 text-lavender shadow-2xl border border-white/10 reveal-slide text-center">
              <span className="font-mono text-xs uppercase tracking-wider text-lavender/60">
                LET&apos;S DISCUSS YOUR WORKFLOWS
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white">
                Facing similar operations and attendance complexity?
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-lavender/70 leading-relaxed">
                Book a 30-minute consultation directly with 3 developers who work directly with you. We review your current workflows and provide architectural recommendations.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-lavender px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white transition-all">
                  <span>Book a free consultation &rarr;</span>
                </BookingButton>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-lavender/30 px-6 py-3.5 text-sm font-semibold text-lavender hover:bg-lavender/10 transition-all"
                >
                  <span>View other case studies</span>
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
