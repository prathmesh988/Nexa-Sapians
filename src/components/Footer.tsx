import Link from 'next/link';
import IndiaClock from '@/components/IndiaClock';
import BookingButton from '@/components/BookingButton';
import { NEXA_CONFIG } from '@/config/nexa';

export default function Footer() {
  const email = NEXA_CONFIG.PUBLIC_EMAIL?.trim();
  const whatsapp = NEXA_CONFIG.PUBLIC_WHATSAPP?.trim();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] bg-ink px-6 sm:px-12 md:px-16 pt-16 sm:pt-24 pb-8 sm:pb-12 text-lavender border border-white/5"
    >
      {/* Subtle Floating Blobs in Dark Footer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0" aria-hidden="true">
        <svg
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          viewBox="0 0 1322 693"
          className="w-full h-full text-purple-950/40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="blob-float-1" transform="translate(100 150) scale(0.7)">
            <path
              d="M629.511 107.568C661 230.462 633.112 446.754 543.937 693L0 693C89.1755 446.754 217.882 230.462 338.39 107.568C405.118 39.424 469.395 0 522.946 0C576.498 0 612.121 39.424 629.511 107.568Z"
              fill="currentColor"
            />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Status Bar */}
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-lavender/30 bg-lavender/10 px-3 py-1 text-xs sm:text-sm font-semibold text-lavender">
            CONTACT · CONSULTATION
          </span>
          <span className="text-xs sm:text-sm text-lavender/60">
            Tell us how your work moves today
          </span>
        </div>

        {/* Big Booking CTA */}
        <div className="mt-8 sm:mt-10 reveal-slide">
          <BookingButton
            className="group inline-flex items-center gap-4 text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white hover:text-lavender transition-colors cursor-pointer"
          >
            <span className="border-b-2 border-transparent group-hover:border-lavender transition-all">
              Book a free consultation
            </span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
              &rarr;
            </span>
          </BookingButton>
        </div>

        {/* Middle Columns (Contact, Capabilities, Studio, Navigation) */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 pt-12 border-t border-lavender/15 text-sm sm:text-base">
          {/* Col 1: Contact & Live Clock */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <p className="font-semibold text-white/90 text-xs tracking-wider uppercase">Studio Base</p>
            <p className="text-lavender/70">India · Remote Across Timezones</p>
            <div className="text-lavender/50 text-xs pt-1">
              <IndiaClock />
            </div>
            {email ? (
              <p className="pt-2 text-xs text-lavender/70">
                <a href={`mailto:${email}`} className="hover:text-white underline">
                  {email}
                </a>
              </p>
            ) : null}
            {whatsapp ? (
              <p className="text-xs text-lavender/70">
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  WhatsApp: {whatsapp}
                </a>
              </p>
            ) : null}
          </div>

          {/* Col 2: Capabilities */}
          <div className="space-y-3">
            <p className="font-semibold text-white/90 text-xs tracking-wider uppercase">Capabilities</p>
            <ul className="space-y-2 text-lavender/70 text-sm">
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Operations Platforms
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Multi-Tenant HRMS
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Data Pipelines &amp; Sync
                </Link>
              </li>
              <li>
                <Link href="/#stack" className="hover:text-white transition-colors">
                  Technologies
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio & Process */}
          <div className="space-y-3">
            <p className="font-semibold text-white/90 text-xs tracking-wider uppercase">Studio &amp; Process</p>
            <ul className="space-y-2 text-lavender/70 text-sm">
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-white transition-colors">
                  Delivery Process
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Pricing Tiers
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Action */}
          <div className="space-y-3">
            <p className="font-semibold text-white/90 text-xs tracking-wider uppercase">Next Steps</p>
            <ul className="space-y-2 text-lavender/70 text-sm">
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-white transition-colors">
                  Consultation Outline
                </Link>
              </li>
              <li>
                <BookingButton className="hover:text-white transition-colors underline">
                  Book 30-Min Call
                </BookingButton>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-lavender/10 text-xs sm:text-sm text-lavender/50">
          <p>&copy; 2026 Nexa Sapiens. 3 developers who work directly with you.</p>
          <div className="flex items-center gap-6">
            <Link href="/#process" className="hover:text-lavender transition-colors">
              Process
            </Link>
            <Link href="/#pricing" className="hover:text-lavender transition-colors">
              Pricing
            </Link>
            <Link href="/about" className="hover:text-lavender transition-colors">
              About
            </Link>
          </div>
        </div>

        {/* Giant Nexa Sapiens Brand Wordmark */}
        <div className="mt-12 sm:mt-16 overflow-hidden reveal-slide" aria-hidden="true">
          <h1 className="font-display text-[12vw] sm:text-[13vw] font-extrabold tracking-[-0.04em] leading-[0.8] text-lavender select-none text-center">
            Nexa Sapiens
          </h1>
        </div>
      </div>
    </footer>
  );
}
