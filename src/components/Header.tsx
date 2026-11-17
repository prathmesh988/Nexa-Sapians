import Link from 'next/link';
import BookingButton from '@/components/BookingButton';

interface HeaderProps {
  activePage?: 'home' | 'work' | 'about' | 'book';
}

export default function Header({ activePage = 'home' }: HeaderProps) {
  const isHome = activePage === 'home';
  const isWork = activePage === 'work';
  const isAbout = activePage === 'about';

  return (
    <header className="relative z-20 flex items-center justify-between pb-6 sm:pb-12 pt-2 px-2 sm:px-4">
      {/* Logo */}
      <Link
        href="/"
        aria-label="Nexa Sapiens home"
        className="group flex items-center gap-3 text-ink transition-transform duration-300 hover:scale-105"
      >
        <div className="flex gap-1 items-center" aria-hidden="true">
          <span className="w-2 h-7 bg-ink rounded-full transform -skew-x-12 transition-transform group-hover:-translate-y-0.5" />
          <span className="w-2 h-7 bg-ink/70 rounded-full transform -skew-x-12 transition-transform group-hover:translate-y-0.5" />
          <span className="w-2 h-7 bg-ink/40 rounded-full transform -skew-x-12 transition-transform group-hover:-translate-y-0.5" />
        </div>
        <span className="font-display text-xl sm:text-2xl font-bold tracking-tight">Nexa Sapiens</span>
      </Link>

      {/* Nav Links */}
      <nav className="flex items-center gap-6 sm:gap-8">
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[0.95rem] font-medium text-ink/80">
          {isHome ? (
            <a href="#services" className="hover:text-ink transition-colors">
              What we do
            </a>
          ) : (
            <Link href="/#services" className="hover:text-ink transition-colors">
              What we do
            </Link>
          )}

          <Link
            href="/work"
            className={
              isWork
                ? 'text-ink font-semibold border-b-2 border-ink pb-0.5'
                : 'hover:text-ink transition-colors'
            }
          >
            Selected Work
          </Link>

          {isHome ? (
            <a href="#process" className="hover:text-ink transition-colors">
              Process
            </a>
          ) : (
            <Link href="/#process" className="hover:text-ink transition-colors">
              Process
            </Link>
          )}

          {isHome ? (
            <a href="#pricing" className="hover:text-ink transition-colors">
              Pricing
            </a>
          ) : (
            <Link href="/#pricing" className="hover:text-ink transition-colors">
              Pricing
            </Link>
          )}

          <Link
            href="/about"
            className={
              isAbout
                ? 'text-ink font-semibold border-b-2 border-ink pb-0.5'
                : 'hover:text-ink transition-colors'
            }
          >
            About
          </Link>

          {isHome ? (
            <a href="#faq" className="hover:text-ink transition-colors">
              FAQ
            </a>
          ) : (
            <Link href="/#faq" className="hover:text-ink transition-colors">
              FAQ
            </Link>
          )}
        </div>

        {/* CTA Pill Button */}
        <BookingButton className="btn-pill inline-flex items-center gap-2 rounded-full bg-ink px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-lavender hover:bg-black transition-all">
          <span>+ Book consultation</span>
        </BookingButton>
      </nav>
    </header>
  );
}
