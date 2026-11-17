'use client';

import React, { useState, useEffect, useRef, useId, useCallback } from 'react';
import { ShowcaseConfig, ShowcaseTabScene } from '@/types/showcase';

interface AppShowcaseProps {
  config: ShowcaseConfig;
}

export default function AppShowcase({ config }: AppShowcaseProps) {
  const [activeTabId, setActiveTabId] = useState<string>(config.tabs[0]?.id || '');
  const activeScene: ShowcaseTabScene =
    config.tabs.find((t) => t.id === activeTabId) || config.tabs[0];

  // Animation state
  // Phase 0: Initial load & number count up (0 - 1500ms)
  // Phase 1: Cursor moves to filter button (1500 - 3200ms)
  // Phase 2: Cursor clicks filter button (3200 - 4000ms)
  // Phase 3: Cursor moves to AI input (4000 - 5800ms)
  // Phase 4: Typing query into AI input (5800 - 8000ms)
  // Phase 5: Cursor clicks send button (8000 - 8700ms)
  // Phase 6: AI reply streams in (8700 - 11800ms)
  // Phase 7: Settle / showcase full state (11800 - 14500ms)
  // Then resets back to 0.
  const [animTime, setAnimTime] = useState<number>(0);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const tabListId = useId();

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // IntersectionObserver to pause animation when offscreen
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animation loop timer
  const LOOP_DURATION = 14500; // 14.5 seconds full cycle

  useEffect(() => {
    if (reducedMotion || !isIntersecting) return;

    let start = performance.now();
    let animFrame: number;

    const tick = (now: number) => {
      const elapsed = (now - start) % LOOP_DURATION;
      setAnimTime(elapsed);
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animFrame);
  }, [activeTabId, isIntersecting, reducedMotion]);

  // Handle Tab Switch
  const handleTabChange = useCallback((tabId: string) => {
    setActiveTabId(tabId);
    setAnimTime(0); // reset animation on tab change
  }, []);

  // Keyboard navigation for tabs
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % config.tabs.length;
      handleTabChange(config.tabs[nextIndex].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + config.tabs.length) % config.tabs.length;
      handleTabChange(config.tabs[prevIndex].id);
    }
  };

  // Compute animated values
  // 1. Progress: 0 to 1
  const isReduced = reducedMotion;
  const t = isReduced ? LOOP_DURATION : animTime;

  // Count up factor (0 -> 1 over first 1.2s)
  const countProgress = isReduced ? 1 : Math.min(1, t / 1200);

  // Filter clicked highlight
  const isFilterClicked = isReduced ? false : t >= 3200 && t <= 4000;

  // Typing question
  const fullQuery = activeScene.aiAssistant.chat.userQuery;
  let typedQuery = '';
  let querySubmitted = false;

  if (isReduced) {
    typedQuery = '';
    querySubmitted = true;
  } else if (t >= 5600 && t < 8000) {
    const typeProgress = Math.min(1, (t - 5600) / 2200);
    const charsToShow = Math.floor(typeProgress * fullQuery.length);
    typedQuery = fullQuery.slice(0, charsToShow);
  } else if (t >= 8000) {
    typedQuery = '';
    querySubmitted = true;
  }

  // Send button clicked
  const isSendClicked = isReduced ? false : t >= 8000 && t <= 8600;

  // AI response streaming
  const fullResponse = activeScene.aiAssistant.chat.assistantResponse;
  let responseProgress = 0;
  if (isReduced) {
    responseProgress = 1;
  } else if (t >= 8700 && t < 11800) {
    responseProgress = Math.min(1, (t - 8700) / 2800);
  } else if (t >= 11800) {
    responseProgress = 1;
  }

  const streamedResponseChars = Math.floor(responseProgress * fullResponse.length);
  const streamedResponse = fullResponse.slice(0, streamedResponseChars);

  // Cursor coordinates (in percentages of the browser window)
  // P0 (0 - 1500ms): hidden or entering from right
  // P1 (1500 - 3200ms): moves to filter pill [x: 42%, y: 31%]
  // P2 (3200 - 4000ms): clicks filter pill
  // P3 (4000 - 5600ms): moves to AI input [x: 82%, y: 88%]
  // P4 (5600 - 8000ms): hovers input
  // P5 (8000 - 8600ms): clicks send button [x: 94%, y: 88%]
  // P6 (8600 - 14000ms): moves subtly aside [x: 88%, y: 92%]
  let cursorX = 90;
  let cursorY = 95;
  let cursorOpacity = 0;
  let cursorClickScale = 1;

  if (!isReduced) {
    if (t < 1200) {
      cursorOpacity = 0;
    } else if (t < 2800) {
      // gliding into filter button
      const p = (t - 1200) / 1600;
      const ease = 0.5 - Math.cos(p * Math.PI) / 2;
      cursorOpacity = Math.min(1, p * 2);
      cursorX = 75 - ease * 33; // 75 -> 42
      cursorY = 60 - ease * 29; // 60 -> 31
    } else if (t < 3600) {
      // hovering and clicking filter button
      cursorOpacity = 1;
      cursorX = 42;
      cursorY = 31;
      if (t >= 3200 && t <= 3500) {
        cursorClickScale = 0.85;
      }
    } else if (t < 5400) {
      // gliding from filter to AI chat input
      const p = (t - 3600) / 1800;
      const ease = 0.5 - Math.cos(p * Math.PI) / 2;
      cursorOpacity = 1;
      cursorX = 42 + ease * 40; // 42 -> 82
      cursorY = 31 + ease * 57; // 31 -> 88
    } else if (t < 7900) {
      // hovering input
      cursorOpacity = 1;
      cursorX = 82;
      cursorY = 88;
    } else if (t < 8500) {
      // click send button
      cursorOpacity = 1;
      cursorX = 94;
      cursorY = 88;
      if (t >= 8000 && t <= 8300) {
        cursorClickScale = 0.85;
      }
    } else if (t < 13500) {
      // idle at bottom right
      cursorOpacity = 0.7;
      cursorX = 92;
      cursorY = 92;
    } else {
      cursorOpacity = Math.max(0, 1 - (t - 13500) / 1000);
    }
  }

  // Chart calculation (SVG Donut)
  const totalValue = activeScene.chartSegments.reduce((sum, seg) => sum + seg.value, 0);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let accumulatedAngle = 0;

  return (
    <div ref={containerRef} className="w-full select-none text-left">
      {/* ==================== 1. TAB SWITCHER PILLS ==================== */}
      <div
        role="tablist"
        aria-label={`${config.projectName} view modes`}
        className="flex items-center gap-1.5 sm:gap-2 mb-2 overflow-x-auto no-scrollbar py-1"
      >
        {config.tabs.map((tab, idx) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`${tabListId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${tabListId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleTabChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                isActive
                  ? 'bg-[#1e2026] text-white shadow-md border border-white/20'
                  : 'bg-black/5 hover:bg-black/10 text-ink/70 hover:text-ink border border-transparent'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* ==================== 2. ONE-LINE SCENE CAPTION ==================== */}
      <p className="text-xs sm:text-[13px] text-ink/70 font-sans mb-3 sm:mb-4 px-1 min-h-[20px] transition-opacity duration-300">
        {activeScene.caption}
      </p>

      {/* ==================== 3. LARGE ROUNDED CONTAINER ==================== */}
      <div
        id={`${tabListId}-panel-${activeScene.id}`}
        role="tabpanel"
        aria-labelledby={`${tabListId}-tab-${activeScene.id}`}
        className="relative rounded-[1.5rem] sm:rounded-[2rem] bg-[#0c0d12] p-2.5 sm:p-4 md:p-5 border border-white/10 shadow-2xl overflow-hidden text-white font-sans"
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-500/10 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-[90px]"
        />

        {/* ==================== 4. BROWSER WINDOW MOCKUP ==================== */}
        <div
          aria-hidden="true"
          className="relative rounded-xl bg-[#13141a] border border-white/10 overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Top Browser Tab Strip */}
          <div className="bg-[#181920] px-3 pt-2.5 pb-0 flex items-center justify-between border-b border-black/40">
            {/* Active Browser Tab */}
            <div className="flex items-center gap-1.5">
              <div className="bg-[#13141a] text-white/90 text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-t-lg border-t border-x border-white/10 flex items-center gap-2 max-w-[190px] sm:max-w-[240px] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                <span className="truncate">{activeScene.browserTitle}</span>
                <span className="text-white/40 hover:text-white/80 cursor-pointer text-[10px] ml-1">×</span>
              </div>
              <button
                type="button"
                tabIndex={-1}
                className="w-5 h-5 flex items-center justify-center rounded text-white/40 hover:text-white/70 hover:bg-white/5 text-xs"
              >
                +
              </button>
            </div>

            {/* Window Controls: Minimize, Maximize, Close */}
            <div className="flex items-center gap-2 text-white/30 text-xs pr-1">
              <span className="cursor-pointer hover:text-white/70">─</span>
              <span className="cursor-pointer hover:text-white/70 text-[10px]">□</span>
              <span className="cursor-pointer hover:text-white/70">✕</span>
            </div>
          </div>

          {/* Browser Navigation & URL Bar */}
          <div className="bg-[#181920] px-3 py-1.5 flex items-center gap-2 sm:gap-3 border-b border-white/5 text-white/40 text-xs">
            {/* Back / Forward / Refresh */}
            <div className="flex items-center gap-2">
              <span className="cursor-pointer hover:text-white/80 text-sm">‹</span>
              <span className="cursor-pointer hover:text-white/80 text-sm">›</span>
              <span className="cursor-pointer hover:text-white/80 text-xs">↻</span>
            </div>

            {/* URL Input Box */}
            <div className="flex-1 bg-[#0e0f14] border border-white/10 rounded-md px-2.5 py-1 flex items-center gap-2 text-[10px] sm:text-xs text-white/70">
              <svg className="w-3 h-3 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <span className="font-mono text-white/90 truncate">{activeScene.url}</span>
              <span className="text-white/30 ml-auto cursor-pointer hover:text-white/70">★</span>
            </div>

            {/* Profile Avatar & Menu */}
            <div className="flex items-center gap-2 text-white/40">
              <div className="w-4 h-4 rounded-full bg-indigo-500/30 border border-indigo-400/50 flex items-center justify-center text-[9px] text-indigo-200 font-bold">
                {activeScene.user.initials}
              </div>
              <span className="cursor-pointer hover:text-white/80">⋮</span>
            </div>
          </div>

          {/* ==================== 5. BROWSER CONTENT WORKSPACE ==================== */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 min-h-[460px] sm:min-h-[500px] bg-[#0e0f14]">
            {/* ---------------- A. LEFT SIDEBAR (cols 1-3) ---------------- */}
            <div className="hidden md:flex md:col-span-3 lg:col-span-2.5 bg-[#121319] border-r border-white/5 p-3 flex-col justify-between text-xs">
              <div>
                {/* User Info */}
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-white/5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                    {activeScene.user.initials}
                  </div>
                  <div className="truncate">
                    <p className="font-semibold text-white/90 text-xs truncate leading-tight">
                      {activeScene.user.name}
                    </p>
                    <p className="text-[10px] text-white/40 truncate">{activeScene.user.role}</p>
                  </div>
                </div>

                {/* Nav Menu */}
                <nav className="space-y-0.5">
                  {activeScene.navItems.map((item) => {
                    const isActive = item.active;
                    return (
                      <div key={item.id}>
                        <div
                          className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                            isActive
                              ? 'bg-white/10 text-white font-semibold'
                              : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                          }`}
                        >
                          <NavIcon icon={item.icon} active={isActive} />
                          <span className="truncate">{item.label}</span>
                        </div>

                        {/* Nested Sub-items */}
                        {item.subItems && (
                          <div className="ml-4 pl-2 my-1 border-l border-white/10 space-y-0.5">
                            {item.subItems.map((sub) => (
                              <div
                                key={sub.id}
                                className={`px-2 py-1 rounded text-[10px] truncate transition-colors ${
                                  sub.active
                                    ? 'bg-white/15 text-white font-medium'
                                    : 'text-white/40 hover:text-white/70'
                                }`}
                              >
                                {sub.label}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Help */}
              <div className="pt-3 border-t border-white/5 flex items-center gap-2 text-white/40 hover:text-white/70 text-[11px] cursor-pointer">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Help &amp; Docs</span>
              </div>
            </div>

            {/* ---------------- B. MAIN CONTENT AREA (cols 4-8 or 4-9) ---------------- */}
            <div className="col-span-1 md:col-span-6 lg:col-span-6 p-3 sm:p-4 flex flex-col gap-3 min-w-0 bg-[#0e0f14]">
              {/* Header Title + Subtitle */}
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2">
                  <span>{activeScene.pageTitle}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </h3>
                <p className="text-[11px] text-white/50 truncate">{activeScene.subtitle}</p>
              </div>

              {/* Action & Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 pb-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {/* Filter Dropdown Pill (Target of virtual mouse click) */}
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-mono transition-all duration-200 border ${
                      isFilterClicked
                        ? 'bg-white/20 border-white/40 text-white scale-95 shadow-inner'
                        : 'bg-[#181920] border-white/10 text-white/80 hover:border-white/20'
                    }`}
                  >
                    <span>{activeScene.filterDropdownLabel}</span>
                    <span className="text-[9px] text-white/40">▾</span>
                  </div>

                  {/* Filter Button */}
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#181920] border border-white/10 px-2 py-1 text-[10px] text-white/60">
                    <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    <span>{activeScene.filterButtonLabel}</span>
                  </div>

                  {/* Date Pill */}
                  <div className="hidden sm:inline-flex items-center gap-1 rounded-md bg-[#181920] border border-white/10 px-2 py-1 text-[10px] text-white/60">
                    <span className="text-[9px]">📅</span>
                    <span>{activeScene.dateLabel}</span>
                  </div>
                </div>

                {/* Right Download / Export */}
                <div className="inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-white/15 px-2 py-1 text-[10px] font-medium text-white transition-colors cursor-pointer border border-white/10">
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>{activeScene.actionButtonLabel}</span>
                </div>
              </div>

              {/* KPI Performance Section */}
              <div className="rounded-xl bg-[#14151c] border border-white/5 p-3">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-white/40">
                    {activeScene.kpiSectionTitle}
                  </span>
                  <span className="text-[9px] font-mono text-emerald-400">● LIVE DATA</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activeScene.kpis.map((kpi) => (
                    <div
                      key={kpi.id}
                      className="rounded-lg bg-[#1a1b24] p-2 border border-white/5 flex flex-col justify-between"
                    >
                      <span className="text-[10px] text-white/50 truncate">{kpi.label}</span>
                      <div className="mt-1">
                        <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
                          {formatAnimatedKpi(kpi.value, countProgress)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-1">
                        <span
                          className={`inline-block text-[9px] font-mono px-1 py-0.2 rounded ${
                            kpi.deltaType === 'positive'
                              ? 'bg-emerald-500/10 text-emerald-300'
                              : kpi.deltaType === 'accent'
                              ? 'bg-sky-500/10 text-sky-300'
                              : 'bg-white/10 text-white/70'
                          }`}
                        >
                          {kpi.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donut Chart Visualization */}
              <div className="rounded-xl bg-[#14151c] border border-white/5 p-3 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between pb-1.5 border-b border-white/5">
                  <span className="text-[10px] font-semibold text-white/70">
                    {activeScene.chartTitle}
                  </span>
                  <span className="text-[9px] font-mono text-white/40">Real-time breakdown</span>
                </div>

                <div className="py-2 flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
                  {/* SVG Donut Chart */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                      {/* Background Track */}
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#20222e"
                        strokeWidth="10"
                      />
                      {/* Segment Circles */}
                      {activeScene.chartSegments.map((seg, sIdx) => {
                        const ratio = seg.value / totalValue;
                        const strokeLength = circumference * ratio * countProgress;
                        const strokeDasharray = `${strokeLength} ${circumference - strokeLength}`;
                        const strokeDashoffset = -circumference * accumulatedAngle * countProgress;
                        accumulatedAngle += ratio;

                        return (
                          <circle
                            key={sIdx}
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="none"
                            stroke={seg.color}
                            strokeWidth="10"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-700 ease-out"
                          />
                        );
                      })}
                    </svg>

                    {/* Donut Center Count */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-mono text-xs sm:text-sm font-bold text-white">
                        {formatAnimatedKpi(activeScene.chartTotalValue, countProgress)}
                      </span>
                      <span className="text-[8px] font-mono text-white/40 max-w-[50px] leading-tight">
                        {activeScene.chartTotalLabel.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Chart Legend */}
                  <div className="space-y-1 text-[10px] font-mono">
                    {activeScene.chartSegments.map((seg, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span className="text-white/60 truncate max-w-[120px] sm:max-w-[150px]">
                          {seg.label}
                        </span>
                        <span className="font-semibold text-white/90 ml-auto">
                          {Math.round(seg.value * countProgress)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ---------------- C. RIGHT SIDE PANEL: AI COPILOT (cols 9-12) ---------------- */}
            <div className="col-span-1 md:col-span-6 lg:col-span-3.5 bg-[#111218] border-t md:border-t-0 md:border-l border-white/5 p-3 flex flex-col justify-between text-xs">
              <div>
                {/* Panel Title Bar */}
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-[10px] text-indigo-300">
                      ✨
                    </span>
                    <span className="font-semibold text-white/90 text-xs">
                      {activeScene.aiAssistant.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-white/40">
                    <span className="cursor-pointer hover:text-white/70">⤢</span>
                    <span className="cursor-pointer hover:text-white/70">−</span>
                    <span className="cursor-pointer hover:text-white/70">✕</span>
                  </div>
                </div>

                {/* Simulated Chat Feed */}
                <div className="space-y-2.5 py-1">
                  {/* User Question Bubble */}
                  <div
                    className={`transition-all duration-300 ${
                      querySubmitted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                    }`}
                  >
                    <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-none bg-indigo-600/30 border border-indigo-500/40 px-2.5 py-1.5 text-[11px] text-indigo-100 shadow-sm">
                      <p>{fullQuery}</p>
                    </div>
                  </div>

                  {/* AI Response Bubble */}
                  <div
                    className={`transition-all duration-300 ${
                      responseProgress > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="rounded-xl rounded-tl-none bg-[#181922] border border-white/10 p-2.5 text-[11px] text-white/90 shadow-md">
                      <div className="flex items-center gap-1.5 mb-1 pb-1 border-b border-white/5 text-[9px] font-mono text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>VERIFIED RECORD FOUND</span>
                      </div>
                      <p className="font-mono text-[10px] sm:text-[11px] text-white/80 leading-relaxed">
                        {streamedResponse}
                        {responseProgress > 0 && responseProgress < 1 && (
                          <span className="inline-block w-1.5 h-3 bg-white ml-0.5 animate-pulse" />
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Context Tag & Input Bar */}
              <div className="mt-3 pt-2 border-t border-white/5 space-y-1.5">
                {/* Context Tag Chip */}
                <div className="inline-flex items-center gap-1 rounded bg-[#1c1d27] border border-white/10 px-2 py-0.5 text-[9px] font-mono text-white/60">
                  <span>Context: {activeScene.aiAssistant.chat.contextTag}</span>
                  <span className="text-[8px] text-white/40 cursor-pointer">✕</span>
                </div>

                {/* Input Box with Send Button */}
                <div className="relative flex items-center bg-[#171822] border border-white/10 rounded-lg px-2.5 py-1.5">
                  <span className="text-white/40 text-xs mr-1.5">💬</span>
                  <div className="flex-1 text-[11px] font-mono text-white/90 truncate min-h-[18px] flex items-center">
                    {typedQuery ? (
                      <span>
                        {typedQuery}
                        <span className="inline-block w-1.5 h-3 bg-white/70 ml-0.5 animate-pulse" />
                      </span>
                    ) : (
                      <span className="text-white/30 italic">Ask anything...</span>
                    )}
                  </div>

                  {/* Send Button */}
                  <button
                    type="button"
                    tabIndex={-1}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      isSendClicked
                        ? 'bg-white text-ink scale-90'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* ==================== 6. VIRTUAL MOUSE CURSOR ==================== */}
            {!isReduced && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 transition-transform duration-75"
                style={{
                  left: `${cursorX}%`,
                  top: `${cursorY}%`,
                  opacity: cursorOpacity,
                  transform: `translate(-2px, -2px) scale(${cursorClickScale})`,
                }}
              >
                <svg
                  className="w-5 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4 2l16 11-7.5 1.5 4.5 7.5-3 1.5-4.5-7.5L4 20V2z" />
                </svg>
                {/* Ripple ring on click */}
                {cursorClickScale < 1 && (
                  <span className="absolute -top-1 -left-1 w-7 h-7 rounded-full bg-white/40 animate-ping" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sample interface disclaimer caption (A6) */}
      <p className="mt-2 text-center text-xs text-ink/50 font-mono">
        Sample interface, not client data
      </p>
    </div>
  );
}

// Helper: Format animated KPI counter
function formatAnimatedKpi(finalVal: string, progress: number): string {
  if (progress >= 1) return finalVal;

  // Extract number from string like "99.4%", "1,420", "< 3s", "354"
  const match = finalVal.match(/[\d.]+/);
  if (!match) return finalVal;

  const rawNum = parseFloat(match[0]);
  const currentNum = rawNum * progress;

  if (finalVal.includes('%')) {
    return `${currentNum.toFixed(1)}%`;
  } else if (finalVal.includes(',')) {
    return Math.floor(currentNum).toLocaleString();
  } else if (finalVal.includes('s')) {
    return `< ${Math.max(1, Math.round(currentNum))}s`;
  } else if (Number.isInteger(rawNum)) {
    return Math.floor(currentNum).toString();
  }

  return currentNum.toFixed(1);
}

// Helper: SVG Icons for Sidebar Nav
function NavIcon({
  icon,
  active,
}: {
  icon: string;
  active?: boolean;
}) {
  const strokeClass = active ? 'text-white' : 'text-white/40';

  switch (icon) {
    case 'home':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      );
    case 'calendar':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case 'activity':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case 'chart':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case 'database':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      );
    case 'box':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
    case 'file-text':
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case 'split':
    default:
      return (
        <svg className={`w-3.5 h-3.5 ${strokeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      );
  }
}

