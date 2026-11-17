'use client';

import { useState, useRef } from 'react';
import gsap from 'gsap';
import { TESTIMONIALS } from '@/data/testimonials';

export default function TestimonialSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const slides = TESTIMONIALS;

  const updateSlide = (idx: number) => {
    setCurrentSlide(idx);
    const targetEl = slideRefs.current[idx];
    if (targetEl) {
      gsap.fromTo(
        targetEl,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  };

  const handlePrev = () => {
    const nextIdx = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (currentSlide + 1) % slides.length;
    updateSlide(nextIdx);
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4">
      <div className="testimonial-box rounded-[1.75rem] sm:rounded-[2.25rem] bg-ink p-8 sm:p-14 md:p-16 text-lavender shadow-2xl border border-white/10 reveal-slide">
        {/* Top Row: Quotes & Slider Controls */}
        <div className="flex items-center justify-between pb-6 sm:pb-8 border-b border-lavender/10">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl font-serif text-lavender/40 leading-none">
              &ldquo;&rdquo;
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-lavender/60 uppercase">
              What operations leadership says
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <span id="testimonial-counter" className="text-xs sm:text-sm font-mono text-lavender/50">
              0{currentSlide + 1} / 0{slides.length}
            </span>
            <button
              id="t-prev"
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-lavender/20 flex items-center justify-center hover:bg-lavender/10 text-lavender transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              id="t-next"
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-lavender/20 flex items-center justify-center hover:bg-lavender/10 text-lavender transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Testimonial Quotes Slider Container */}
        <div className="mt-8 relative min-h-[160px] sm:min-h-[140px]">
          {slides.map((s, idx) => (
            <div
              key={s.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`t-slide ${currentSlide === idx ? 'block' : 'hidden'} transition-opacity duration-500`}
            >
              <p className="font-display text-lg sm:text-2xl md:text-3xl font-medium leading-relaxed text-lavender/95 italic">
                &ldquo;{s.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                {s.img ? (
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-lavender/20"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-lavender/20 border-2 border-lavender/30 flex items-center justify-center text-lavender font-mono font-bold text-sm tracking-wider">
                    {s.initials}
                  </div>
                )}
                <div>
                  <h4 className="font-display font-semibold text-white text-base">{s.name}</h4>
                  <p className="text-xs sm:text-sm text-lavender/60">{s.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
