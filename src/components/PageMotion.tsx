'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface PageMotionProps {
  enableParallax?: boolean;
}

export default function PageMotion({ enableParallax = false }: PageMotionProps) {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero Section Entrance Animation
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.set('.hero-badge, .hero-title, .hero-sub, .hero-bottom', { clearProps: 'all' });
        },
      });

      const heroBadge = document.querySelector('.hero-badge');
      const heroTitle = document.querySelector('.hero-title');
      const heroSub = document.querySelector('.hero-sub');
      const heroBottom = document.querySelector('.hero-bottom');

      if (heroBadge) heroTl.from(heroBadge, { y: -20, opacity: 0, duration: 0.8, delay: 0.2 });
      if (heroTitle) heroTl.from(heroTitle, { y: 40, opacity: 0, duration: 1.1 }, '-=0.5');
      if (heroSub) heroTl.from(heroSub, { y: 25, opacity: 0, duration: 0.9 }, '-=0.7');
      if (heroBottom) heroTl.from(heroBottom, { y: 20, opacity: 0, duration: 0.8 }, '-=0.6');

      // 2. Floating Ambient Blobs Animation
      gsap.to('.blob-float-1', {
        y: -18,
        x: 10,
        rotation: 3,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.blob-float-2', {
        y: 20,
        x: -12,
        rotation: -2,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.blob-float-3', {
        y: -15,
        x: -8,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 3. When-in-view Slide-In Animations (excluding dynamic filter work items)
      const revealElements = gsap.utils.toArray<HTMLElement>('.reveal-slide:not(.work-item)');
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If element is already in view or above it, make sure it is 100% visible immediately!
        if (rect.top < window.innerHeight * 0.95) {
          gsap.set(el, { opacity: 1, y: 0, clearProps: 'all' });
          return;
        }

        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            onEnter: () => {
              gsap.set(el, { clearProps: 'opacity,transform' });
            },
          },
          y: 45,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'all',
        });
      });

      // 4. Parallax effect on Work Cards (Opposite vertical motion on left vs right columns)
      if (enableParallax) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!prefersReduced) {
          const mm = gsap.matchMedia();

          mm.add('(min-width: 768px)', () => {
            // Left column cards: glide slightly downward as user scrolls past (-28px to +28px)
            const leftCards = gsap.utils.toArray<HTMLElement>('.parallax-card-left');
            leftCards.forEach((card) => {
              gsap.fromTo(
                card,
                { y: -28 },
                {
                  y: 28,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.2,
                  },
                }
              );
            });

            // Right column cards: glide opposite (slightly upward as user scrolls past: +28px to -28px)
            const rightCards = gsap.utils.toArray<HTMLElement>('.parallax-card-right');
            rightCards.forEach((card) => {
              gsap.fromTo(
                card,
                { y: 28 },
                {
                  y: -28,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.2,
                  },
                }
              );
            });
          });
        }

        // Parallax effect on Work Card Images (subtle depth inside the card frame)
        const cards = gsap.utils.toArray<HTMLElement>('.project-card:not(.work-item)');
        cards.forEach((card) => {
          const img = card.querySelector('.project-card-img');
          if (img) {
            gsap.fromTo(
              img,
              { y: -10 },
              {
                y: 15,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.2,
                },
              }
            );
          }
        });
      }
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname, enableParallax]);

  return null;
}
