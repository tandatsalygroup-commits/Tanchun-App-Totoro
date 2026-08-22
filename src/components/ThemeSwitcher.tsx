import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  BookOpen,
} from 'lucide-react';

export type SceneType = 'asme' | 'velorah' | 'lumina' | 'measured';

export interface ThemeSwitcherProps {
  currentScene: SceneType;
  onSelectScene: (scene: SceneType) => void;
  isAutoCycle: boolean;
  onToggleAutoCycle: () => void;
  cycleIntervalSeconds?: number;
  onOpenStudyNook: () => void;
}

const SCENES: { id: SceneType; label: string; shortLabel: string; dotColor: string }[] = [
  { id: 'asme', label: '1. Tanchun (Khám Phá)', shortLabel: '1. Khám Phá', dotColor: 'bg-cyan-400' },
  { id: 'velorah', label: '2. Tanchun (Dreams)', shortLabel: '2. Dreams', dotColor: 'bg-indigo-400' },
  { id: 'lumina', label: '3. Tanchun (Cosmic)', shortLabel: '3. Cosmic', dotColor: 'bg-amber-400' },
  { id: 'measured', label: '4. Tanchun (Spotlight)', shortLabel: '4. Spotlight', dotColor: 'bg-emerald-400' },
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  currentScene,
  onSelectScene,
  isAutoCycle,
  onToggleAutoCycle,
  cycleIntervalSeconds = 15,
  onOpenStudyNook,
}) => {
  const [progress, setProgress] = useState(0);

  const handlePrev = () => {
    const currentIndex = SCENES.findIndex((s) => s.id === currentScene);
    const prevIndex = (currentIndex - 1 + SCENES.length) % SCENES.length;
    onSelectScene(SCENES[prevIndex].id);
  };

  const handleNext = () => {
    const currentIndex = SCENES.findIndex((s) => s.id === currentScene);
    const nextIndex = (currentIndex + 1) % SCENES.length;
    onSelectScene(SCENES[nextIndex].id);
  };

  // Animate cycle progress bar
  useEffect(() => {
    if (!isAutoCycle) {
      setProgress(0);
      return;
    }

    const intervalTime = 100; // ms
    const totalSteps = (cycleIntervalSeconds * 1000) / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      const pct = (currentStep / totalSteps) * 100;
      setProgress(pct);
      if (currentStep >= totalSteps) {
        currentStep = 0;
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isAutoCycle, cycleIntervalSeconds, currentScene]);

  return (
    <aside
      id="theme-switcher-control"
      aria-label="Scene Navigator"
      className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 select-none animate-fade-rise max-w-[96vw]"
    >
      <div className="liquid-glass-card rounded-full px-2.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-1 sm:gap-2 border border-white/20 shadow-2xl backdrop-blur-xl">
        {/* Previous Scene arrow */}
        <button
          type="button"
          onClick={handlePrev}
          className="p-1 sm:p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="Đổi cảnh trước (hoặc phím ←)"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Scene Buttons */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {SCENES.map((scene) => {
            const isActive = currentScene === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelectScene(scene.id)}
                className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-neutral-950 font-bold shadow-md scale-105'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${scene.dotColor}`} />
                <span className="hidden md:inline">{scene.label}</span>
                <span className="inline md:hidden">{scene.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Next Scene arrow */}
        <button
          type="button"
          onClick={handleNext}
          className="p-1 sm:p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="Đổi cảnh tiếp theo (hoặc phím →)"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        <div className="h-4 w-[1px] bg-white/20 mx-0.5 hidden sm:block" />

        {/* Auto Cycle Toggle */}
        <button
          type="button"
          onClick={onToggleAutoCycle}
          className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
            isAutoCycle
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
              : 'text-neutral-400 hover:text-white hover:bg-white/5'
          }`}
          title={isAutoCycle ? 'Tắt tự động đổi cảnh' : 'Bật tự động luân phiên 4 cảnh mỗi 15s'}
        >
          {isAutoCycle ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
          <span>{isAutoCycle ? 'Tự đổi 4 cảnh' : 'Tự đổi: Tắt'}</span>
        </button>

        {/* Study Nook Floating Trigger */}
        <button
          type="button"
          onClick={onOpenStudyNook}
          className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/30 text-cyan-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ml-0.5"
          title="Mở Góc Học Tập & Deep Work"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Góc Học Tập</span>
        </button>
      </div>

      {/* Mini cycle progress bar indicator when auto-cycle is ON */}
      {isAutoCycle && (
        <div className="w-36 mx-auto mt-1.5 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-400 rounded-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </aside>
  );
};
