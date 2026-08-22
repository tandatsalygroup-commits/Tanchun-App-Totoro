import React from 'react';
import { motion } from 'motion/react';
import {
  Music2,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  BookOpen,
  Sparkles,
  ChevronLeft,
  ArrowRight,
  Compass,
} from 'lucide-react';

export interface LuminaHeroProps {
  onOpenStudyNook: () => void;
  onSwitchTheme: () => void;
}

export const LuminaHero: React.FC<LuminaHeroProps> = ({
  onOpenStudyNook,
  onSwitchTheme,
}) => {
  return (
    <div
      id="lumina-scene"
      className="relative w-full min-h-screen overflow-x-hidden flex flex-col items-center justify-between text-white selection:bg-white/20 selection:text-white"
    >
      {/* Background Video */}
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
        className="fixed inset-0 w-full h-full object-cover z-[0] pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4"
      />

      {/* Subtle atmospheric vignette */}
      <div
        className="fixed inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-[1] pointer-events-none"
        aria-hidden="true"
      />

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 py-8 flex flex-col min-h-screen justify-between">
        {/* Upper Navigation Bar */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full"
        >
          <div className="liquid-glass rounded-full px-6 py-3.5 flex items-center justify-between shadow-2xl backdrop-blur-md">
            {/* Left: Brand & Back Switcher */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onSwitchTheme}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all hover:scale-105"
                title="Chuyển sang cảnh khác"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 256 256"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M 4.688 136 C 68.373 136 120 187.627 120 251.312 C 120 252.883 119.967 254.445 119.905 256 L 0 256 L 0 136.096 C 1.555 136.034 3.117 136 4.688 136 Z M 251.312 136 C 252.883 136 254.445 136.034 256 136.096 L 256 256 L 136.095 256 C 136.032 254.438 136.001 252.875 136 251.312 C 136 187.627 187.627 136 251.312 136 Z M 119.905 0 C 119.967 1.555 120 3.117 120 4.688 C 120 68.373 68.373 120 4.687 120 C 3.117 120 1.555 119.967 0 119.905 L 0 0 Z M 256 119.905 C 254.445 119.967 252.883 120 251.312 120 C 187.627 120 136 68.373 136 4.687 C 136 3.117 136.033 1.555 136.095 0 L 256 0 Z" />
                </svg>
                <span className="text-lg font-semibold tracking-wider text-white">
                  LUMINA
                </span>
              </div>
            </div>

            {/* Center Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-white/80">
              <a
                href="#labs"
                className="hover:text-white transition-colors uppercase tracking-wider"
              >
                Labs & Workshops
              </a>
              <a
                href="#deep-dive"
                className="hover:text-white transition-colors uppercase tracking-wider"
              >
                Deep Dive Series
              </a>
              <a
                href="#global-circle"
                className="hover:text-white transition-colors uppercase tracking-wider"
              >
                Global Circle
              </a>
              <a
                href="#roadmap"
                className="hover:text-white transition-colors uppercase tracking-wider"
              >
                Future Roadmap
              </a>
            </nav>

            {/* Right: Góc Học Tập & Deep Work Trigger */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenStudyNook}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-white transition-colors px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Góc Học Tập</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </button>
            </div>
          </div>
        </motion.header>

        {/* Upper Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="mt-12 md:mt-16 text-center flex flex-col items-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-neutral-300 mb-6 backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-cyan-300 animate-spin-slow" />
            <span className="tracking-wide">Cosmic Wonders & Global Clarity</span>
          </div>

          <h1
            style={{ fontFamily: "'Instrument Serif', serif" }}
            className="text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.05] tracking-tight text-white mb-6"
          >
            Where cosmic visions illuminate new frontiers.
          </h1>

          <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
            Explore deep perspectives on science, human ingenuity, and cosmic
            horizons. Experience unfiltered insights for focused minds.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="liquid-glass rounded-full px-8 py-3 text-sm font-medium text-white hover:scale-105 transition-all shadow-xl inline-flex items-center gap-2"
            >
              <span>Khám Phá Sổ Tay & Pomodoro</span>
              <ArrowRight className="w-4 h-4 text-white/80" />
            </button>
          </div>
        </motion.div>

        {/* Footer Component from user specifications */}
        <motion.footer
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="liquid-glass w-full rounded-3xl p-6 md:p-10 text-white/70 mt-16 md:mt-24 mb-16 shadow-2xl"
        >
          {/* Top Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-10">
            {/* Logo and Description */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 256 256"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M 4.688 136 C 68.373 136 120 187.627 120 251.312 C 120 252.883 119.967 254.445 119.905 256 L 0 256 L 0 136.096 C 1.555 136.034 3.117 136 4.688 136 Z M 251.312 136 C 252.883 136 254.445 136.034 256 136.096 L 256 256 L 136.095 256 C 136.032 254.438 136.001 252.875 136 251.312 C 136 187.627 187.627 136 251.312 136 Z M 119.905 0 C 119.967 1.555 120 3.117 120 4.688 C 120 68.373 68.373 120 4.687 120 C 3.117 120 1.555 119.967 0 119.905 L 0 0 Z M 256 119.905 C 254.445 119.967 252.883 120 251.312 120 C 187.627 120 136 68.373 136 4.687 C 136 3.117 136.033 1.555 136.095 0 L 256 0 Z" />
                </svg>
                <span className="text-xl font-medium tracking-wide text-white">
                  LUMINA
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm text-white/80">
                Lumina provides premium clarity on global events and cosmic
                wonders - shared with all for free.
              </p>
            </div>

            {/* Links Section */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Column 1 */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-white font-medium mb-4">
                  Discover
                </h4>
                <ul className="text-xs space-y-3 flex flex-col">
                  <a
                    href="#labs"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenStudyNook();
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Labs & Workshops
                  </a>
                  <a
                    href="#deep-dive"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenStudyNook();
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Deep Dive Series
                  </a>
                  <a href="#circle" className="hover:text-white transition-colors">
                    Global Circle
                  </a>
                  <a
                    href="#vault"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenStudyNook();
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Resource Vault
                  </a>
                  <a href="#roadmap" className="hover:text-white transition-colors">
                    Future Roadmap
                  </a>
                </ul>
              </div>

              {/* Column 2 */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-white font-medium mb-4">
                  The Mission
                </h4>
                <ul className="text-xs space-y-3 flex flex-col">
                  <a href="#story" className="hover:text-white transition-colors">
                    Origin Story
                  </a>
                  <a href="#collective" className="hover:text-white transition-colors">
                    The Collective
                  </a>
                  <a href="#newsroom" className="hover:text-white transition-colors">
                    Newsroom Hub
                  </a>
                  <a href="#team" className="hover:text-white transition-colors">
                    Join the Team
                  </a>
                </ul>
              </div>

              {/* Column 3 */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-white font-medium mb-4">
                  Concierge
                </h4>
                <ul className="text-xs space-y-3 flex flex-col">
                  <a href="#contact" className="hover:text-white transition-colors">
                    Get in Touch
                  </a>
                  <a href="#privacy" className="hover:text-white transition-colors">
                    Legal Privacy
                  </a>
                  <a href="#agreement" className="hover:text-white transition-colors">
                    User Agreement
                  </a>
                  <a href="#concern" className="hover:text-white transition-colors">
                    Report Concern
                  </a>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            <p className="text-[10px] uppercase tracking-widest opacity-50 font-mono">
              Curated by @GotInGeorgiG
            </p>

            <div className="flex items-center gap-4">
              <span className="text-[10px] uppercase tracking-widest opacity-50">
                Join the Journey:
              </span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenStudyNook}
                  aria-label="Music & Ambient"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white cursor-pointer"
                  title="Mở Ambient Audio"
                >
                  <Music2 size={16} />
                </button>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                >
                  <Twitter size={16} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                >
                  <Youtube size={16} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                >
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};
