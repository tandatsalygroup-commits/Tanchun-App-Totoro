import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft } from 'lucide-react';

export interface MeasuredHeroProps {
  onOpenStudyNook: () => void;
  onSwitchTheme: () => void;
}

export const MeasuredHero: React.FC<MeasuredHeroProps> = ({
  onOpenStudyNook,
  onSwitchTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const maskLayerRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);

  // Mouse & Mask State
  const mousePosRef = useRef<{ x: number; y: number }>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  });
  const smoothMouseRef = useRef<{ x: number; y: number }>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  });
  const animFrameRef = useRef<number | null>(null);

  const radius = 260;

  useEffect(() => {
    // Generate radial gradient canvas mask for spotlight reveal
    const size = radius * 2;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (ctx && maskLayerRef.current) {
      const gradient = ctx.createRadialGradient(
        radius,
        radius,
        0,
        radius,
        radius,
        radius
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.4, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.75)');
      gradient.addColorStop(0.75, 'rgba(255, 255, 255, 0.4)');
      gradient.addColorStop(0.88, 'rgba(255, 255, 255, 0.12)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      const dataUrl = canvas.toDataURL();
      const maskEl = maskLayerRef.current;
      maskEl.style.webkitMaskImage = `url(${dataUrl})`;
      maskEl.style.maskImage = `url(${dataUrl})`;
      maskEl.style.webkitMaskRepeat = 'no-repeat';
      maskEl.style.maskRepeat = 'no-repeat';
      maskEl.style.webkitMaskSize = `${size}px ${size}px`;
      maskEl.style.maskSize = `${size}px ${size}px`;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mousePosRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Animation Loop with lerp smoothing & grid parallax
    const animate = () => {
      smoothMouseRef.current.x +=
        (mousePosRef.current.x - smoothMouseRef.current.x) * 0.1;
      smoothMouseRef.current.y +=
        (mousePosRef.current.y - smoothMouseRef.current.y) * 0.1;

      if (maskLayerRef.current) {
        const posX = smoothMouseRef.current.x - radius;
        const posY = smoothMouseRef.current.y - radius;
        maskLayerRef.current.style.webkitMaskPosition = `${posX}px ${posY}px`;
        maskLayerRef.current.style.maskPosition = `${posX}px ${posY}px`;
      }

      if (gridBgRef.current) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const offsetX = ((smoothMouseRef.current.x - centerX) / (centerX || 1)) * -16;
        const offsetY = ((smoothMouseRef.current.y - centerY) / (centerY || 1)) * -16;
        gridBgRef.current.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [radius]);

  return (
    <div
      ref={containerRef}
      id="measured-scene"
      className="relative w-full h-[100dvh] overflow-hidden bg-black text-white select-none"
    >
      {/* Navigation (z-50) */}
      <nav
        id="measured-nav"
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 pointer-events-none"
      >
        {/* Logo & Quick Back Switcher */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            type="button"
            onClick={onSwitchTheme}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all hover:scale-105"
            title="Chuyển sang cảnh khác"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            className="cursor-pointer hover:opacity-80 transition-opacity"
            onClick={onSwitchTheme}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 256 256"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z"
                fill="white"
              />
            </svg>
          </div>
        </div>

        {/* Desktop Center Pill */}
        <div className="hidden md:flex items-center space-x-1 liquid-glass rounded-full px-2 py-1.5 pointer-events-auto shadow-lg">
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full cursor-pointer"
          >
            Device
          </button>
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full cursor-pointer"
          >
            Real Stories
          </button>
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full cursor-pointer"
          >
            Science
          </button>
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full cursor-pointer"
          >
            Plans
          </button>
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full cursor-pointer"
          >
            Reach Us
          </button>
          <button
            type="button"
            onClick={onOpenStudyNook}
            className="px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition-colors rounded-full bg-cyan-500/10 border border-cyan-400/20 inline-flex items-center gap-1.5 cursor-pointer ml-1"
          >
            <BookOpen className="w-3 h-3" />
            <span>Góc Học Tập</span>
          </button>
        </div>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={onOpenStudyNook}
          className="hidden md:flex items-center space-x-2 liquid-glass rounded-full px-5 py-2.5 pointer-events-auto transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-sm font-medium text-white">Reserve Yours</span>
        </button>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Navigation Menu"
          className="md:hidden flex flex-col items-end justify-center w-12 h-12 rounded-full liquid-glass pointer-events-auto gap-1.5 px-3.5 transition-transform active:scale-95 cursor-pointer"
        >
          <span className="w-5 h-[1.5px] bg-white rounded-full"></span>
          <span className="w-3.5 h-[1.5px] bg-white rounded-full"></span>
        </button>
      </nav>

      {/* Mobile Fullscreen Menu Overlay (z-55) */}
      {mobileMenuOpen && (
        <div
          id="measured-mobile-menu"
          className="fixed inset-0 z-[55] bg-[#0a0a0a] flex flex-col p-6 animate-fade-rise"
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Navigation Menu"
              className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center close-btn-anim transition-transform active:scale-95 cursor-pointer"
            >
              <div className="relative w-4 h-4">
                <span className="absolute top-1/2 left-0 w-4 h-[1.5px] bg-white rounded-full rotate-45 -translate-y-1/2"></span>
                <span className="absolute top-1/2 left-0 w-4 h-[1.5px] bg-white rounded-full -rotate-45 -translate-y-1/2"></span>
              </div>
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <a
              href="#device"
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl sm:text-4xl font-medium text-white/90 hover:text-white transition-colors"
            >
              Device
            </a>
            <a
              href="#stories"
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl sm:text-4xl font-medium text-white/90 hover:text-white transition-colors"
            >
              Real Stories
            </a>
            <a
              href="#science"
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl sm:text-4xl font-medium text-white/90 hover:text-white transition-colors"
            >
              Science
            </a>
            <a
              href="#plans"
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl sm:text-4xl font-medium text-white/90 hover:text-white transition-colors"
            >
              Plans
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStudyNook();
              }}
              className="text-2xl sm:text-3xl font-medium text-cyan-300 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <BookOpen className="w-6 h-6" />
              <span>Góc Học Tập & Deep Work</span>
            </button>
          </div>

          <div className="pb-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStudyNook();
              }}
              className="flex items-center space-x-3 liquid-glass rounded-full px-8 py-4 w-full max-w-sm justify-center cursor-pointer hover:scale-105 transition-all"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
              <span className="text-lg font-medium text-white">
                Reserve Yours
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main Hero Container */}
      <main className="relative w-full h-[100dvh] overflow-hidden bg-black font-sans">
        {/* Layer 1: Grid Background (z-0) with parallax */}
        <div
          ref={gridBgRef}
          id="grid-bg"
          className="absolute -inset-[10%] w-[120%] h-[120%] z-0 opacity-15 pointer-events-none will-change-transform"
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Layer 2: Background Image (z-10) */}
        <div
          className="absolute inset-0 z-10 bg-center bg-cover bg-no-repeat pointer-events-none"
          style={{
            backgroundImage: `url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85')`,
          }}
        />

        {/* Layer 3: Hero Text "MEASURED" (z-20) */}
        <div className="absolute inset-x-0 top-16 sm:top-24 md:top-28 z-20 flex justify-center pointer-events-none">
          <h1
            className="text-white uppercase tracking-tight leading-[0.9] text-[4.5rem] xs:text-[5.5rem] sm:text-[9rem] md:text-[12rem] lg:text-[15rem] font-normal"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Measured
          </h1>
        </div>

        {/* Layer 4: Overlay Image Terrarium (z-25) */}
        <img
          src="https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png"
          alt="Terrarium Specimen"
          className="absolute inset-0 w-full h-full object-cover z-25 pointer-events-none"
        />

        {/* Layer 5: Spotlight Reveal Video with Dynamic Mask (z-30) */}
        <div
          ref={maskLayerRef}
          id="mask-layer"
          className="absolute inset-0 z-30 pointer-events-none will-change-[mask-position]"
        >
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ clipPath: 'inset(40% 0 0 0)' }}
          />
        </div>
      </main>
    </div>
  );
};
