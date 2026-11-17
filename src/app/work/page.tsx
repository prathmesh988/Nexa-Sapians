import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AmbientBlobs from '@/components/AmbientBlobs';
import PageMotion from '@/components/PageMotion';
import WorkFilterGrid from '@/components/WorkFilterGrid';
import { NEXA_CONFIG } from '@/config/site';

export const metadata: Metadata = {
  title: 'Selected Work & Case Studies — Nexa Sapiens',
  description:
    'Explore custom software case studies by Nexa Sapiens. Real operational breakdowns, custom software solutions, and verified outcomes for mid-sized businesses.',
  openGraph: {
    title: 'Selected Work | Nexa Sapiens Portfolio',
    description:
      'What we built, for whom, and what changed. Detailed operational case studies with zero fabricated metrics.',
  },
};

export default function WorkPage() {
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

          {/* HERO SECTION */}
          <section className="relative z-10 flex min-h-[46vh] sm:min-h-[52vh] flex-col items-center justify-center text-center px-4 py-12 sm:py-20">
            {/* Eyebrow Badge */}
            <div className="hero-badge mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-ink/30 bg-white/40 backdrop-blur-sm px-4 py-1 text-xs sm:text-sm font-medium text-ink tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider">
                CASE STUDIES &amp; PRODUCTION SYSTEMS
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[0.96] text-ink">
              What we built, for whom, and what changed.
            </h1>

            {/* Subtitle */}
            <p className="hero-sub mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-muted">
              Every case study details a real operational breakdown, the custom software built to fix it, and the verified operational outcome. Stack details support the solution, not the other way around.
            </p>

            <WorkFilterGrid />
          </section>
        </div>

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
                LET&apos;S EVALUATE YOUR BREAKDOWNS
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white">
                Have an operational breakdown like these?
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-lavender/70 leading-relaxed">
                Book a 30-minute introductory call. We will examine your existing spreadsheets or legacy systems, discuss architectural options, and provide a fixed-milestone roadmap.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={NEXA_CONFIG.BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-booking-btn
                  className="btn-pill inline-flex items-center gap-2 rounded-full bg-lavender px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white transition-all"
                >
                  <span>Book a free consultation &rarr;</span>
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-lavender/30 px-6 py-3.5 text-sm font-semibold text-lavender hover:bg-lavender/10 transition-all"
                >
                  <span>How we deliver</span>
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

