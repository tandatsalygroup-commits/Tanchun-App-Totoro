import React, { useEffect, useRef, useState } from 'react';
import {
  Globe,
  ArrowRight,
  Instagram,
  Twitter,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export interface HeroSectionProps {
  onOpenStudyNook: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenStudyNook,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const fadingOutRef = useRef<boolean>(false);
  const currentOpacityRef = useRef<number>(0);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Custom requestAnimationFrame-based fade system (500ms fade-in / fade-out, resuming from current opacity)
  const fadeTo = (
    targetOpacity: number,
    durationMs: number = 500,
    onComplete?: () => void
  ) => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    const startOpacity = currentOpacityRef.current;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Linear interpolation from current opacity
      const newOpacity = startOpacity + (targetOpacity - startOpacity) * progress;
      currentOpacityRef.current = newOpacity;

      if (videoRef.current) {
        videoRef.current.style.opacity = String(newOpacity);
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
        if (onComplete) onComplete();
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Initially opacity is 0
    video.style.opacity = '0';
    currentOpacityRef.current = 0;

    const handlePlay = () => {
      fadingOutRef.current = false;
      fadeTo(1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      const remainingTime = video.duration - video.currentTime;

      // When 0.55 seconds remain before video ends, start 500ms fade-out
      if (remainingTime <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        fadeTo(0, 500);
      }
    };

    const handleEnded = () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      currentOpacityRef.current = 0;
      if (videoRef.current) {
        videoRef.current.style.opacity = '0';
      }

      // After 100ms, reset to currentTime = 0, play, and fade back in
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          fadingOutRef.current = false;
          videoRef.current
            .play()
            .then(() => {
              fadeTo(1, 500);
            })
            .catch(() => {
              // Video play policy fallback
            });
        }
      }, 100);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Initial play trigger
    video.play().catch(() => {
      // Auto-play was prevented; fallback fade in
      fadeTo(1, 500);
    });

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <div
      id="hero-wrapper"
      className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-between text-white select-none"
    >
      {/* Full-screen Background Video shifted down by 17% (translate-y-[17%]) */}
      <video
        ref={videoRef}
        muted
        autoPlay
        playsInline
        preload="auto"
        disableRemotePlayback
        {...{
          'webkit-playsinline': 'true',
          'x5-playsinline': 'true',
        }}
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none translate-y-[17%]"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          type="video/mp4"
        />
      </video>

      {/* Navigation bar (relative z-20, padding pl-6 pr-6 py-6) */}
      <nav className="relative z-20 pl-6 pr-6 py-6 w-full">
        <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto w-full shadow-lg">
          {/* Left side: Logo with Globe icon + text "Asme" and Nav links */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="flex items-center gap-2 text-white font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              <Globe className="w-6 h-6 text-white" />
              <span>Asme</span>
            </a>

            {/* Nav links (hidden on mobile, shown on md:) */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                Pricing
              </a>
              <a
                href="#about"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                About
              </a>
              {/* Góc Học Tập Nav Button */}
              <button
                type="button"
                onClick={onOpenStudyNook}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white transition-colors text-sm font-medium px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Góc Học Tập</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </button>
            </div>
          </div>

          {/* Right side: Sign Up & Login */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="text-white text-sm font-medium hover:text-white/80 transition-colors"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="liquid-glass rounded-full px-6 py-2 text-sm text-white font-medium hover:bg-white/5 transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero content area (relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]) */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%] max-w-4xl mx-auto w-full">
        {/* Heading: "Built for the curious" */}
        <h1
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap font-normal"
        >
          Built for the curious
        </h1>

        {/* Max-w-xl container below heading */}
        <div className="max-w-xl w-full space-y-4 mx-auto flex flex-col items-center">
          {/* Email input bar */}
          <form
            onSubmit={handleSubscribe}
            className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 w-full shadow-2xl"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="text-white placeholder:text-white/40 text-base flex-1 bg-transparent border-none focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="bg-white rounded-full p-3 text-black hover:scale-105 transition-transform flex items-center justify-center shrink-0 cursor-pointer shadow-md"
            >
              <ArrowRight className="w-5 h-5 text-black" />
            </button>
          </form>

          {subscribed && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-4 py-2 rounded-full animate-fade-rise">
              <CheckCircle2 className="w-4 h-4" />
              <span>Cảm ơn bạn! Chúng tôi đã lưu email và sẵn sàng gửi thông tin mới nhất.</span>
            </div>
          )}

          {/* Subtitle text */}
          <p className="text-white text-sm leading-relaxed px-4">
            Stay updated with the latest news and insights. Subscribe to our
            newsletter today and never miss out on exciting updates.
          </p>

          {/* Action buttons: Manifesto & Góc học tập */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer inline-flex items-center gap-2 shadow-lg"
            >
              <span>Manifesto</span>
            </button>

            <button
              type="button"
              onClick={onOpenStudyNook}
              className="liquid-glass rounded-full px-8 py-3 text-cyan-200 hover:text-white text-sm font-medium hover:bg-cyan-500/10 transition-all cursor-pointer inline-flex items-center gap-2 border border-cyan-400/30 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Mở Góc Học Tập & Deep Work</span>
            </button>
          </div>
        </div>
      </main>

      {/* Social icons footer (relative z-10 flex justify-center gap-4 pb-12) */}
      <footer className="relative z-10 flex justify-center gap-4 pb-12">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <button
          type="button"
          onClick={onOpenStudyNook}
          aria-label="Global Focus Community"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110"
        >
          <Globe className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
};
