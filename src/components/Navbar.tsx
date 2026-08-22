import React, { useState } from 'react';
import { Menu, X, Sparkles, BookOpen } from 'lucide-react';

export interface NavbarProps {
  onOpenStudyNook: () => void;
  onBeginJourney: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenStudyNook,
  onBeginJourney,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-20 w-full">
      <nav
        id="navbar"
        className="relative flex flex-row items-center justify-between px-6 sm:px-8 py-6 max-w-7xl mx-auto w-full"
      >
        {/* Logo */}
        <a
          href="#"
          className="text-3xl tracking-tight text-white hover:opacity-90 transition-opacity select-none focus:outline-none"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Velorah<sup className="text-xs ml-0.5 font-sans font-light">®</sup>
        </a>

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

          {/* Góc Học Tập / Study Nook Link */}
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

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={onOpenStudyNook}
            className="inline-flex items-center gap-1 text-xs text-white px-2.5 py-1.5 rounded-full bg-white/10 border border-white/15"
          >
            <BookOpen className="w-3 h-3 text-cyan-300" />
            <span>Góc học tập</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white rounded-full bg-white/5 border border-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 pb-6 pt-2 max-w-7xl mx-auto">
          <div className="liquid-glass-card rounded-2xl p-5 flex flex-col gap-4 border border-white/15 shadow-2xl">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-white font-medium py-1"
            >
              Home
            </a>
            <a
              href="#studio"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-neutral-400 hover:text-white py-1"
            >
              Studio
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-neutral-400 hover:text-white py-1"
            >
              About
            </a>
            <a
              href="#journal"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-neutral-400 hover:text-white py-1"
            >
              Journal
            </a>
            <a
              href="#reach-us"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-neutral-400 hover:text-white py-1"
            >
              Reach Us
            </a>

            <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStudyNook();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 text-sm font-medium"
              >
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Mở Góc Học Tập & Deep Work</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBeginJourney();
                }}
                className="w-full liquid-glass rounded-full py-3 text-sm text-white font-medium"
              >
                Begin Journey
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
