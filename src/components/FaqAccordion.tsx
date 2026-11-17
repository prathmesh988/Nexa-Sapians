'use client';

import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'How does the studio handle production support?',
    answer:
      'Every production delivery includes bug-fix support with agreed response times. For ongoing operations platforms, we offer dedicated monthly maintenance retainers where you work directly with our developers.',
  },
  {
    question: 'What if one developer is unavailable?',
    answer:
      "Our developers work across each other's projects, so a build never depends on one person. We practice code reviews and shared understanding across every architectural layer.",
  },
  {
    question: 'Do you require full payment upfront?',
    answer:
      'No. Payments follow the work: 50% to start, 30% at a working milestone, 20% before handover. You see working software at agreed checkpoints and approve each one.',
  },
  {
    question: 'What happens to our source code and data after launch?',
    answer:
      'Code and hosting ownership are written into the contract. We deploy to a hosting account you own or we agree on together.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="faq-list divide-y divide-ink/15 border-y border-ink/15">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="faq-item py-6 sm:py-7 reveal-slide">
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="faq-btn w-full flex items-center justify-between text-left gap-6 group cursor-pointer"
            >
              <span className="font-display text-lg sm:text-2xl font-semibold text-ink group-hover:text-ink/80 transition-colors">
                {faq.question}
              </span>
              <span
                className={`faq-icon text-2xl font-light text-ink transition-transform duration-300 shrink-0 inline-block ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`faq-answer pt-4 text-base sm:text-lg text-muted leading-relaxed transition-all duration-300 ${
                isOpen ? 'block' : 'hidden'
              }`}
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
