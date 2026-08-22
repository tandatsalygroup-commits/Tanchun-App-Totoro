import React, { useEffect, useRef, useState } from 'react';
import {
  Globe,
  ArrowRight,
  Instagram,
  Twitter,
  BookOpen,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Clock,
  Headphones,
  Layers,
  Flame,
  CloudRain,
  Compass,
  Moon,
  Sun,
  Eye,
} from 'lucide-react';
import { SceneType } from './ThemeSwitcher';

export interface AsmeHeroProps {
  currentScene: SceneType;
  onOpenStudyNook: () => void;
  onOpenFlashcards: () => void;
  onOpenDashboard: () => void;
  onOpenWeather: () => void;
  onSwitchTheme: () => void;
  onSignUp?: () => void;
}

interface SceneConfig {
  name: string;
  badge: string;
  headline: string;
  subtitle: string;
  nextSceneLabel: string;
  accentColor: string;
  glowClass1: string;
  glowClass2: string;
  videoSrc?: string;
  videoClass?: string;
}

const SCENE_CONFIGS: Record<SceneType, SceneConfig> = {
  asme: {
    name: 'Tanchun (Khám Phá)',
    badge: 'Khám Phá',
    headline: 'Dành cho tâm hồn khao khát khám phá',
    subtitle:
      'Đừng chỉ đọc tin tức, hãy thấu hiểu thế giới. Đăng ký ngay để nhận những góc nhìn độc quyền, không giật tít, không rác',
    nextSceneLabel: 'Cảnh 2: Dreams →',
    accentColor: 'text-cyan-300',
    glowClass1: 'bg-amber-500/10',
    glowClass2: 'bg-cyan-500/10',
    videoSrc:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4',
    videoClass: 'translate-y-[17%] opacity-90',
  },
  velorah: {
    name: 'Tanchun (Dreams)',
    badge: 'Dreams',
    headline: 'Dành cho những giấc mơ vút bay trong tĩnh lặng',
    subtitle:
      'Không gian tĩnh tại cho những tâm hồn sâu sắc, tự do mơ ước và xây dựng ý tưởng đột phá giữa thế giới hối hả',
    nextSceneLabel: 'Cảnh 3: Cosmic →',
    accentColor: 'text-indigo-300',
    glowClass1: 'bg-indigo-500/15',
    glowClass2: 'bg-purple-500/15',
    videoSrc:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4',
    videoClass: 'opacity-90',
  },
  lumina: {
    name: 'Tanchun (Cosmic)',
    badge: 'Cosmic',
    headline: 'Khai mở chân trời tri thức và kỳ quan vũ trụ',
    subtitle:
      'Khám phá những góc nhìn sâu sắc về khoa học, trí tuệ nhân loại và những chân trời vô tận với sự tĩnh tâm tuyệt đối',
    nextSceneLabel: 'Cảnh 4: Spotlight →',
    accentColor: 'text-amber-300',
    glowClass1: 'bg-amber-500/15',
    glowClass2: 'bg-cyan-500/15',
    videoSrc:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4',
    videoClass: 'opacity-90',
  },
  measured: {
    name: 'Tanchun (Spotlight)',
    badge: 'Spotlight',
    headline: 'Hội tụ tiêu điểm ánh sáng và chiều sâu tri thức',
    subtitle:
      'Chiêm ngưỡng vẻ đẹp thiên nhiên tĩnh tại dưới ánh đèn tiêu điểm, kiến tạo không gian tập trung sâu và minh mẫn',
    nextSceneLabel: 'Cảnh 1: Khám Phá →',
    accentColor: 'text-emerald-300',
    glowClass1: 'bg-emerald-500/15',
    glowClass2: 'bg-teal-500/15',
    videoSrc:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4',
    videoClass: 'opacity-90',
  },
};

export const AsmeHero: React.FC<AsmeHeroProps> = ({
  currentScene = 'asme',
  onOpenStudyNook,
  onOpenFlashcards,
  onOpenDashboard,
  onOpenWeather,
  onSwitchTheme,
  onSignUp,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] = useState(false);
  const [activeFloatingCard, setActiveFloatingCard] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Spotlight refs for Measured theme
  const maskLayerRef = useRef<HTMLDivElement>(null);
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

  const currentConfig = SCENE_CONFIGS[currentScene] || SCENE_CONFIGS.asme;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsWorkspaceMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Ensure video auto-plays seamlessly
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  }, [currentScene]);

  // Spotlight radial gradient canvas mask for Measured scene
  useEffect(() => {
    if (currentScene !== 'measured') return;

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
  }, [currentScene, radius]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 400);
    }
  };

  return (
    <div
      id="tanchun-scene"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#03060c] select-none transition-colors duration-700"
    >
      {/* ========================================================================= */}
      {/* BACKGROUND LAYERS ACCORDING TO SELECTED THEME */}
      {/* ========================================================================= */}

      {/* 1. Base Gradient Background */}
      <div
        className={`absolute inset-0 z-0 pointer-events-none transition-all duration-700 ${
          currentScene === 'velorah'
            ? 'bg-gradient-to-b from-[#060e1d] via-[#051322] to-[#020710]'
            : currentScene === 'lumina'
            ? 'bg-gradient-to-b from-[#0d0a1c] via-[#070512] to-[#020206]'
            : currentScene === 'measured'
            ? 'bg-gradient-to-b from-[#04120f] via-[#020907] to-[#010504]'
            : 'bg-gradient-to-b from-[#060a12] via-[#040810] to-[#020307]'
        }`}
      />

      {/* 2. Atmospheric Ambient Glow Orbs */}
      <div
        className={`absolute top-[20%] left-[25%] w-[50vw] h-[50vw] rounded-full blur-[130px] pointer-events-none z-0 transition-all duration-700 ${currentConfig.glowClass1}`}
      />
      <div
        className={`absolute top-[40%] right-[20%] w-[45vw] h-[45vw] rounded-full blur-[140px] pointer-events-none z-0 transition-all duration-700 ${currentConfig.glowClass2}`}
      />

      {/* 3. Scene-specific Background Render */}
      {currentScene === 'measured' ? (
        /* Spotlight Terrarium Background Layers */
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Terrarium Base Image */}
          <div
            className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-80"
            style={{
              backgroundImage: `url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85')`,
            }}
          />
          {/* Specimen Overlay PNG */}
          <img
            src="https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png"
            alt="Terrarium Botanical"
            className="absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
          />
          {/* Interactive Dynamic Mask Layer with spotlight video */}
          <div
            ref={maskLayerRef}
            className="absolute inset-0 pointer-events-none will-change-[mask-position]"
          >
            <video
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{ clipPath: 'inset(35% 0 0 0)' }}
            />
          </div>
          {/* Overlay vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
        </div>
      ) : (
        /* Video Backgrounds for Khám Phá, Dreams, Cosmic */
        <video
          key={currentConfig.videoSrc}
          ref={videoRef}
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
          className={`absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-opacity duration-700 ${currentConfig.videoClass || 'opacity-90'}`}
        >
          {currentConfig.videoSrc && (
            <source src={currentConfig.videoSrc} type="video/mp4" />
          )}
        </video>
      )}

      {/* Subtle Ingress Overlay for contrast */}
      <div
        className="absolute inset-0 bg-black/25 z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* NAVIGATION BAR (Gốc Tanchun với đầy đủ Không Gian Làm Việc, Thời Tiết, v.v.) */}
      {/* ========================================================================= */}
      <nav className="relative z-30 pl-6 pr-6 py-6 w-full">
        <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto w-full shadow-lg">
          {/* Left side: Logo + "Không Gian Làm Việc" Dropdown */}
          <div className="flex items-center gap-6 sm:gap-8">
            <a
              href="#"
              className="flex items-center gap-2 text-white font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              <Globe className="w-6 h-6 text-white" />
              <span>Tanchun</span>
              <span className="hidden sm:inline-block text-[11px] font-normal px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 font-sans border border-white/15">
                {currentConfig.badge}
              </span>
            </a>

            {/* Dropdown Menu: "Không Gian Làm Việc" (Gộp Thẻ Nhớ, Học Tập, Tổng Quan, Thời Tiết) */}
            <div ref={dropdownRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
                onMouseEnter={() => setIsWorkspaceMenuOpen(true)}
                className={`flex items-center gap-1.5 text-sm font-medium px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                  isWorkspaceMenuOpen
                    ? 'bg-white/20 text-white shadow-inner'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>Không Gian Làm Việc</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isWorkspaceMenuOpen ? 'rotate-180 text-cyan-300' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu Popup */}
              {isWorkspaceMenuOpen && (
                <div
                  onMouseLeave={() => setIsWorkspaceMenuOpen(false)}
                  className="absolute top-full left-0 mt-2 w-72 liquid-glass-card bg-[#09101d]/95 border border-white/20 rounded-2xl p-2.5 shadow-2xl backdrop-blur-2xl animate-fade-rise z-50"
                >
                  <div className="text-[10px] uppercase font-semibold text-neutral-400 px-3 py-1 tracking-wider flex items-center justify-between">
                    <span>Các Chuyên Mục Học Tập</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  </div>

                  {/* Mục 1: Thẻ Nhớ (Flashcard System) */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsWorkspaceMenuOpen(false);
                      onOpenFlashcards();
                    }}
                    className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 group-hover:scale-105 transition-transform shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        <span>Thẻ Nhớ (Flashcards)</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-400/20 text-cyan-300 font-mono">
                          Lưu trữ
                        </span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Ôn tập thông minh & lưu kiến thức vĩnh viễn
                      </div>
                    </div>
                  </button>

                  {/* Mục 2: Học Tập (Pomodoro & Deep Work) */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsWorkspaceMenuOpen(false);
                      onOpenStudyNook();
                    }}
                    className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
                  >
                    <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 group-hover:scale-105 transition-transform shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                        Học Tập (Deep Work)
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Đồng hồ Pomodoro & giáo trình tập trung
                      </div>
                    </div>
                  </button>

                  {/* Mục 3: Tổng Quan (Dashboard & Lịch Đốm Lửa Tháng) */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsWorkspaceMenuOpen(false);
                      onOpenDashboard();
                    }}
                    className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
                  >
                    <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-400/25 text-amber-300 group-hover:scale-105 transition-transform shrink-0">
                      <Flame className="w-4 h-4 fill-amber-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                        <span>Tổng Quan (Dashboard)</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 font-mono">
                          Lịch Lửa 🔥
                        </span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Ghi nhận sự cố gắng & chuỗi ngày kiên trì
                      </div>
                    </div>
                  </button>

                  {/* Mục 4: Dự Báo Thời Tiết (Weather Forecast) */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsWorkspaceMenuOpen(false);
                      onOpenWeather();
                    }}
                    className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 group-hover:scale-105 transition-transform shrink-0">
                      <CloudRain className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        <span>Dự Báo Thời Tiết</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-400/20 text-cyan-300 font-mono">
                          10°C Central Jakarta
                        </span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Biểu đồ nhiệt độ spline, bão & mưa lofi học tập
                      </div>
                    </div>
                  </button>

                  <div className="h-[1px] bg-white/10 my-1.5" />

                  {/* Quick trigger */}
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsWorkspaceMenuOpen(false);
                        onOpenWeather();
                      }}
                      className="py-1.5 px-2.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[11px] font-semibold text-center hover:bg-cyan-500/25 transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <CloudRain className="w-3 h-3" />
                      <span>Xem Thời Tiết</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsWorkspaceMenuOpen(false);
                        onOpenDashboard();
                      }}
                      className="py-1.5 px-2.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold text-center hover:bg-amber-500/25 transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Flame className="w-3 h-3 fill-amber-400" />
                      <span>Xem Lịch Lửa</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Góc Học Tập Nav Pill */}
            <button
              type="button"
              onClick={onOpenStudyNook}
              className="hidden lg:inline-flex items-center gap-1.5 text-cyan-300 hover:text-white transition-colors text-sm font-medium px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Góc Học Tập</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </button>

            {/* Quick Thời Tiết Nav Pill */}
            <button
              type="button"
              onClick={onOpenWeather}
              className="hidden xl:inline-flex items-center gap-1.5 text-neutral-300 hover:text-cyan-300 transition-colors text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 cursor-pointer"
            >
              <CloudRain className="w-3.5 h-3.5 text-cyan-300" />
              <span>Thời Tiết Hôm Nay (22/08): 10°C</span>
            </button>
          </div>

          {/* Right side: Next Scene Switcher, Sign Up & Login */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onSwitchTheme}
              className="hidden sm:inline-flex text-xs text-neutral-300 hover:text-white transition-all px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 cursor-pointer shadow-sm"
              title="Chuyển sang cảnh tiếp theo"
            >
              <span>{currentConfig.nextSceneLabel}</span>
            </button>
            <button
              type="button"
              onClick={onSignUp || onOpenStudyNook}
              className="text-white text-sm font-medium hover:text-white/80 transition-colors cursor-pointer"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={onSignUp || onOpenStudyNook}
              className="liquid-glass rounded-full px-6 py-2 text-sm text-white font-medium hover:bg-white/5 transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* HERO MAIN CONTENT (Headline, Subtitle, Newsletter, Action Buttons) */}
      {/* ========================================================================= */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[15%] sm:-translate-y-[20%] max-w-4xl mx-auto w-full">
        <h1
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight font-normal max-w-3xl leading-[1.08] animate-fade-rise"
        >
          {currentConfig.headline}
        </h1>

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
              placeholder="Nhập địa chỉ email của bạn..."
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
          <p className="text-white/90 text-sm md:text-base leading-relaxed px-4 max-w-lg">
            {currentConfig.subtitle}
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenWeather}
              className="liquid-glass rounded-full px-6 py-3 text-cyan-200 hover:text-white text-sm font-medium hover:bg-cyan-500/15 transition-all cursor-pointer inline-flex items-center gap-2 border border-cyan-400/35 shadow-lg"
            >
              <CloudRain className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Dự Báo Thời Tiết (10°C)</span>
            </button>

            <button
              type="button"
              onClick={onOpenDashboard}
              className="liquid-glass rounded-full px-6 py-3 text-amber-200 hover:text-white text-sm font-medium hover:bg-amber-500/10 transition-all cursor-pointer inline-flex items-center gap-2 border border-amber-400/30 shadow-lg"
            >
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>Tổng Quan & Lịch Đốm Lửa</span>
            </button>

            <button
              type="button"
              onClick={onOpenStudyNook}
              className="liquid-glass rounded-full px-6 py-3 text-white hover:text-cyan-200 text-sm font-medium hover:bg-white/10 transition-all cursor-pointer inline-flex items-center gap-2 border border-white/20 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Mở Góc Học Tập</span>
            </button>
          </div>
        </div>
      </main>

      {/* ========================================================================= */}
      {/* FLOATING GLASSMORPHISM FEATURE CARDS (Chỉ hiển thị trên máy tính/màn hình lớn - Ẩn trên điện thoại để không che khung hình) */}
      {/* ========================================================================= */}
      <div className="hidden md:block absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {/* CARD 1: Đồng hồ Pomodoro (Phía bên trái) */}
        <div
          className={`absolute left-6 md:left-10 lg:left-20 xl:left-28 top-[50%] -translate-y-1/2 pointer-events-auto transition-all duration-300 cursor-pointer animate-float-slow ${
            activeFloatingCard === 'pomodoro' ? 'scale-105 z-30' : 'scale-100'
          }`}
          onMouseEnter={() => setActiveFloatingCard('pomodoro')}
          onMouseLeave={() => setActiveFloatingCard(null)}
          onClick={onOpenStudyNook}
        >
          <div
            className={`liquid-glass-card rounded-2xl p-3.5 sm:p-4 max-w-[210px] sm:max-w-[230px] border transition-all duration-300 backdrop-blur-xl shadow-xl ${
              activeFloatingCard === 'pomodoro'
                ? 'border-cyan-400/60 shadow-cyan-500/20 bg-[#08182b]/85'
                : 'border-white/15 bg-black/40 hover:border-cyan-400/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0 shadow-sm">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-xs sm:text-sm font-semibold text-white truncate">
                  Đồng hồ Pomodoro
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-cyan-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>25:00 • 528Hz Focus</span>
                </div>
              </div>
            </div>

            {/* Expanded hover description */}
            <div
              className={`text-left overflow-hidden transition-all duration-300 ease-out ${
                activeFloatingCard === 'pomodoro'
                  ? 'max-h-24 opacity-100 mt-2.5 pt-2 border-t border-white/10'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[11px] text-neutral-300 leading-snug">
                Tối ưu chu kỳ tập trung 25 phút kết hợp tần số âm thanh Alpha giúp thăng hoa Deep Work.
              </p>
              <div className="mt-2 text-[10px] font-bold text-cyan-300 flex items-center gap-1">
                <span>Khám phá ngay</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: Không gian Lofi (Phía bên phải) */}
        <div
          className={`absolute right-6 md:right-10 lg:right-20 xl:right-28 top-[48%] -translate-y-1/2 pointer-events-auto transition-all duration-300 cursor-pointer animate-float-slow-reverse ${
            activeFloatingCard === 'lofi' ? 'scale-105 z-30' : 'scale-100'
          }`}
          onMouseEnter={() => setActiveFloatingCard('lofi')}
          onMouseLeave={() => setActiveFloatingCard(null)}
          onClick={onOpenStudyNook}
        >
          <div
            className={`liquid-glass-card rounded-2xl p-3.5 sm:p-4 max-w-[210px] sm:max-w-[230px] border transition-all duration-300 backdrop-blur-xl shadow-xl ${
              activeFloatingCard === 'lofi'
                ? 'border-indigo-400/60 shadow-indigo-500/20 bg-[#120f2e]/85'
                : 'border-white/15 bg-black/40 hover:border-indigo-400/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0 shadow-sm">
                <Headphones className="w-4 h-4" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-xs sm:text-sm font-semibold text-white truncate">
                  Không gian Lofi
                </div>
                {/* Audio visualizer bars */}
                <div className="flex items-center gap-0.5 mt-0.5">
                  <span className="w-1 h-2 bg-indigo-400 rounded-full animate-pulse" />
                  <span
                    className="w-1 h-3 bg-indigo-300 rounded-full animate-pulse"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <span
                    className="w-1 h-1.5 bg-indigo-400 rounded-full animate-pulse"
                    style={{ animationDelay: '0.4s' }}
                  />
                  <span
                    className="w-1 h-2.5 bg-indigo-300 rounded-full animate-pulse"
                    style={{ animationDelay: '0.1s' }}
                  />
                  <span className="text-[10px] text-indigo-300 ml-1 font-mono">
                    Sóng Não Alpha
                  </span>
                </div>
              </div>
            </div>

            {/* Expanded hover description */}
            <div
              className={`text-left overflow-hidden transition-all duration-300 ease-out ${
                activeFloatingCard === 'lofi'
                  ? 'max-h-24 opacity-100 mt-2.5 pt-2 border-t border-white/10'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[11px] text-neutral-300 leading-snug">
                Âm hưởng thư giãn, tiếng mưa êm dịu và tần số sóng não giúp tâm trí tĩnh lặng tuyệt đối.
              </p>
              <div className="mt-2 text-[10px] font-bold text-indigo-300 flex items-center gap-1">
                <span>Bật âm thanh</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>

        {/* CARD 3: Thẻ Nhớ / Flashcard Chủ đề (Phía góc dưới bên phải) */}
        <div
          className={`hidden lg:block absolute right-10 md:right-16 lg:right-28 xl:right-36 top-[74%] -translate-y-1/2 pointer-events-auto transition-all duration-300 cursor-pointer animate-float-gent ${
            activeFloatingCard === 'flashcard' ? 'scale-105 z-30' : 'scale-100'
          }`}
          onMouseEnter={() => setActiveFloatingCard('flashcard')}
          onMouseLeave={() => setActiveFloatingCard(null)}
          onClick={onOpenFlashcards}
        >
          <div
            className={`liquid-glass-card rounded-2xl p-3.5 sm:p-4 max-w-[210px] sm:max-w-[240px] border transition-all duration-300 backdrop-blur-xl shadow-xl ${
              activeFloatingCard === 'flashcard'
                ? 'border-amber-400/60 shadow-amber-500/20 bg-[#241a08]/85'
                : 'border-white/15 bg-black/40 hover:border-amber-400/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0 shadow-sm">
                <Layers className="w-4 h-4" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-xs sm:text-sm font-semibold text-white truncate">
                  Thẻ Nhớ (Flashcard)
                </div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300">
                  <Sparkles className="w-3 h-3" />
                  <span>Lưu Vào Là Nhớ Mãi</span>
                </div>
              </div>
            </div>

            {/* Expanded hover description */}
            <div
              className={`text-left overflow-hidden transition-all duration-300 ease-out ${
                activeFloatingCard === 'flashcard'
                  ? 'max-h-24 opacity-100 mt-2.5 pt-2 border-t border-white/10'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[11px] text-neutral-300 leading-snug">
                Hệ thống lật thẻ thông minh, ghi nhớ ngắt quãng và tự do tạo ngân hàng kiến thức cá nhân.
              </p>
              <div className="mt-2 text-[10px] font-bold text-amber-300 flex items-center gap-1">
                <span>Mở Thẻ Nhớ</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>

        {/* CARD 4: Dự Báo Thời Tiết (Phía góc dưới bên trái) */}
        <div
          className={`hidden lg:block absolute left-8 md:left-14 lg:left-24 xl:left-32 top-[74%] -translate-y-1/2 pointer-events-auto transition-all duration-300 cursor-pointer animate-float-slow ${
            activeFloatingCard === 'weather' ? 'scale-105 z-30' : 'scale-100'
          }`}
          onMouseEnter={() => setActiveFloatingCard('weather')}
          onMouseLeave={() => setActiveFloatingCard(null)}
          onClick={onOpenWeather}
        >
          <div
            className={`liquid-glass-card rounded-2xl p-3.5 sm:p-4 max-w-[210px] sm:max-w-[240px] border transition-all duration-300 backdrop-blur-xl shadow-xl ${
              activeFloatingCard === 'weather'
                ? 'border-cyan-400/60 shadow-cyan-500/20 bg-[#061825]/85'
                : 'border-white/15 bg-black/40 hover:border-cyan-400/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0 shadow-sm">
                <CloudRain className="w-4 h-4" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-xs sm:text-sm font-semibold text-white truncate">
                  Dự Báo Thời Tiết
                </div>
                <div className="flex items-center gap-1 text-[10px] text-cyan-300 font-mono">
                  <span>Hôm nay 22/08 • 10°C</span>
                </div>
              </div>
            </div>

            {/* Expanded hover description */}
            <div
              className={`text-left overflow-hidden transition-all duration-300 ease-out ${
                activeFloatingCard === 'weather'
                  ? 'max-h-24 opacity-100 mt-2.5 pt-2 border-t border-white/10'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[11px] text-neutral-300 leading-snug">
                Theo dõi diễn biến mây mưa, biểu đồ nhiệt độ spline và âm hưởng thời tiết thư giãn.
              </p>
              <div className="mt-2 text-[10px] font-bold text-cyan-300 flex items-center gap-1">
                <span>Xem thời tiết</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SOCIAL ICONS FOOTER */}
      {/* ========================================================================= */}
      <footer className="relative z-10 flex justify-center gap-4 pb-12">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110 cursor-pointer"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110 cursor-pointer"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <button
          type="button"
          onClick={onOpenDashboard}
          aria-label="Global Focus Community"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all hover:scale-110 cursor-pointer"
          title="Tổng quan nỗ lực"
        >
          <Globe className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
};
