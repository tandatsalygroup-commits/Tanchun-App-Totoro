import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Sparkles, ChevronLeft } from 'lucide-react';

export interface VelorahHeroProps {
  onOpenStudyNook: () => void;
  onBeginJourney: () => void;
  onSwitchTheme: () => void;
}

export const VelorahHero: React.FC<VelorahHeroProps> = ({
  onOpenStudyNook,
  onBeginJourney,
  onSwitchTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      id="velorah-hero"
      className="relative min-h-screen bg-[#051322] overflow-hidden flex flex-col justify-between text-white select-none transition-opacity duration-700"
    >
      {/* Fullscreen Video Background - Starry Flower Field */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disableRemotePlayback
        {...{
          'webkit-playsinline': 'true',
          'x5-playsinline': 'true',
        }}
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle Ingress Overlay for contrast */}
      <div
        className="absolute inset-0 bg-[#051322]/20 z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Navigation bar */}
      <header className="relative z-20 w-full">
        <nav
          id="velorah-nav"
          className="relative flex flex-row items-center justify-between px-6 sm:px-8 py-6 max-w-7xl mx-auto w-full"
        >
          {/* Logo with optional Back/Switch button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onSwitchTheme}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all hover:scale-105"
              title="Chuyển sang cảnh Tanchun"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <a
              href="#"
              className="text-3xl tracking-tight text-white hover:opacity-90 transition-opacity select-none focus:outline-none"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Velorah<sup className="text-xs ml-0.5 font-sans font-light">®</sup>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-sm font-medium text-white transition-colors"
            >
              Home
            </a>
            <a
              href="#studio"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Studio
            </a>
            <a
              href="#about"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#journal"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Journal
            </a>
            <a
              href="#reach-us"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Reach Us
            </a>

            {/* Góc Học Tập Link */}
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="inline-flex items-center gap-1.5 text-sm text-neutral-300 hover:text-white transition-colors px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/20"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-300" />
              <span>Góc Học Tập</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </button>
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              type="button"
              onClick={onBeginJourney}
              className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white hover:scale-[1.03] transition-transform duration-200 cursor-pointer font-medium"
            >
              Begin Journey
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="inline-flex items-center gap-1 text-xs text-white px-2.5 py-1.5 rounded-full bg-white/10 border border-white/15"
            >
              <BookOpen className="w-3 h-3 text-cyan-300" />
              <span>Góc học tập</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Content Section */}
      <main
        id="velorah-hero-content"
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-20 pb-28 max-w-7xl mx-auto w-full"
      >
        {/* H1 Heading */}
        <h1
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-white"
        >
          Where{' '}
          <em className="not-italic text-neutral-400">dreams</em>{' '}
          rise{' '}
          <em className="not-italic text-neutral-400">through the silence.</em>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-rise-delay text-neutral-400 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed font-normal">
          We&apos;re designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        {/* Action Controls */}
        <div className="animate-fade-rise-delay-2 flex flex-col sm:flex-row items-center gap-4 mt-12">
          {/* Primary CTA */}
          <button
            type="button"
            onClick={onBeginJourney}
            className="liquid-glass rounded-full px-14 py-5 text-base text-white hover:scale-[1.03] transition-all duration-200 cursor-pointer font-medium shadow-2xl flex items-center gap-2 group"
          >
            <span>Begin Journey</span>
            <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>

          {/* Góc Học Tập Quick Trigger */}
          <button
            type="button"
            onClick={onOpenStudyNook}
            className="liquid-glass rounded-full px-8 py-5 text-sm text-cyan-200 hover:text-white hover:scale-[1.03] transition-all duration-200 cursor-pointer font-medium flex items-center gap-2.5 border border-cyan-400/20"
          >
            <BookOpen className="w-4 h-4 text-cyan-300" />
            <span>Vào Góc Học Tập & Deep Work</span>
          </button>
        </div>
      </main>

      {/* Bottom info */}
      <footer className="relative z-10 pb-6 text-center text-xs text-neutral-500 font-mono tracking-widest uppercase pointer-events-none">
        Velorah Focus Studio • System v2.6
      </footer>
    </div>
  );
};
