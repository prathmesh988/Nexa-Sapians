'use client';

import { useState } from 'react';
import Link from 'next/link';

type Category = 'all' | 'hrms' | 'compliance';

export default function WorkFilterGrid() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');

  const filterButtons: { key: Category; label: string }[] = [
    { key: 'all', label: 'All Case Studies' },
    { key: 'hrms', label: 'HRMS & Payroll' },
    { key: 'compliance', label: 'Compliance & Operations' },
  ];

  const isVisible = (category: Category) => {
    return activeFilter === 'all' || activeFilter === category;
  };

  return (
    <>
      {/* Category Filters */}
      <div className="hero-bottom mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {filterButtons.map((btn) => {
          const isActive = activeFilter === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              data-filter={btn.key}
              onClick={() => setActiveFilter(btn.key)}
              className={`filter-btn rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-ink text-lavender active'
                  : 'border border-ink/20 bg-white/40 text-ink font-medium hover:bg-white/80'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* CASE STUDIES GRID */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {/* Case 1: Airvincible */}
          <div
            data-category="hrms"
            className={`project-card work-item rounded-[1.75rem] bg-white p-6 sm:p-8 border border-ink/5 shadow-sm transition-all duration-300 ${
              isVisible('hrms') ? 'block opacity-100 scale-100' : 'hidden opacity-0 scale-95'
            }`}
          >
            <Link href="/work/airvincible" className="group block">
              <div className="relative overflow-hidden rounded-[1.25rem] aspect-[16/10] bg-ink/5">
                <img
                  src="/images/work/jinbo.webp"
                  alt="Airvincible Case Study"
                  className="project-card-img absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-ink/60 to-transparent">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg">
                    Read full case study &rarr;
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-0.5 text-xs font-mono font-medium text-muted">
                  BPO · MULTI-TENANT HRMS
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-ink/80 transition-colors">
                Airvincible: Multi-tenant HRMS
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                BPO operations platform for attendance, shift management, leave approvals, and automated payroll calculations.
              </p>
              <div className="mt-4 pt-4 border-t border-ink/10 flex items-center justify-between text-xs sm:text-sm font-semibold text-ink">
                <span>View architectural breakdown</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </Link>
          </div>

          {/* Case 2: Ekta Enterprises */}
          <div
            data-category="compliance"
            className={`project-card work-item rounded-[1.75rem] bg-white p-6 sm:p-8 border border-ink/5 shadow-sm transition-all duration-300 ${
              isVisible('compliance') ? 'block opacity-100 scale-100' : 'hidden opacity-0 scale-95'
            }`}
          >
            <Link href="/work/ekta-enterprises" className="group block">
              <div className="relative overflow-hidden rounded-[1.25rem] aspect-[16/10] bg-ink/5">
                <img
                  src="/images/work/huisarts.webp"
                  alt="Ekta Enterprises Case Study"
                  className="project-card-img absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-ink/60 to-transparent">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg">
                    Read full case study &rarr;
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-0.5 text-xs font-mono font-medium text-muted">
                  FMCG · COMPLIANCE &amp; OPERATIONS
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-ink/80 transition-colors">
                Ekta Enterprises: Compliance and operations platform
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                FMCG compliance management, batch records, supplier hierarchy, and audit trails.
              </p>
              <div className="mt-4 pt-4 border-t border-ink/10 flex items-center justify-between text-xs sm:text-sm font-semibold text-ink">
                <span>View architectural breakdown</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
