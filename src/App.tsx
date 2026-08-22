import React, { useState, useEffect } from 'react';
import { AsmeHero } from './components/AsmeHero';
import { StudyNookModal } from './components/StudyNookModal';
import { SignUpModal } from './components/SignUpModal';
import { FlashcardModal } from './components/FlashcardModal';
import { DashboardModal } from './components/DashboardModal';
import { WeatherModal } from './components/WeatherModal';
import { ThemeSwitcher, SceneType } from './components/ThemeSwitcher';

const SCENE_ORDER: SceneType[] = ['asme', 'velorah', 'lumina', 'measured'];

export const App: React.FC = () => {
  const [currentScene, setCurrentScene] = useState<SceneType>('asme');
  const [isAutoCycle, setIsAutoCycle] = useState(true);
  const [isStudyNookOpen, setIsStudyNookOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isFlashcardsOpen, setIsFlashcardsOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isWeatherOpen, setIsWeatherOpen] = useState(false);
  const cycleIntervalSeconds = 15;

  // Ensure document title is always Tanchun across all browsers
  useEffect(() => {
    document.title = 'Tanchun — Không Gian Học Tập & Khám Phá';
  }, []);

  // Auto-cycle alternating effect across the 4 scenes
  useEffect(() => {
    if (
      !isAutoCycle ||
      isStudyNookOpen ||
      isSignUpOpen ||
      isFlashcardsOpen ||
      isDashboardOpen ||
      isWeatherOpen
    )
      return;

    const timer = setInterval(() => {
      setCurrentScene((prev) => {
        const currentIndex = SCENE_ORDER.indexOf(prev);
        const nextIndex = (currentIndex + 1) % SCENE_ORDER.length;
        return SCENE_ORDER[nextIndex];
      });
    }, cycleIntervalSeconds * 1000);

    return () => clearInterval(timer);
  }, [
    isAutoCycle,
    isStudyNookOpen,
    isSignUpOpen,
    isFlashcardsOpen,
    isDashboardOpen,
    isWeatherOpen,
    cycleIntervalSeconds,
  ]);

  // Keyboard navigation (Arrow keys to switch scenes)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setCurrentScene((prev) => {
          const currentIndex = SCENE_ORDER.indexOf(prev);
          return SCENE_ORDER[(currentIndex + 1) % SCENE_ORDER.length];
        });
      } else if (e.key === 'ArrowLeft') {
        setCurrentScene((prev) => {
          const currentIndex = SCENE_ORDER.indexOf(prev);
          return SCENE_ORDER[
            (currentIndex - 1 + SCENE_ORDER.length) % SCENE_ORDER.length
          ];
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenStudyNook = () => {
    setIsStudyNookOpen(true);
  };

  const handleOpenFlashcards = () => {
    setIsFlashcardsOpen(true);
  };

  const handleOpenDashboard = () => {
    setIsDashboardOpen(true);
  };

  const handleOpenWeather = () => {
    setIsWeatherOpen(true);
  };

  const handleBeginJourney = () => {
    setIsStudyNookOpen(true);
  };

  const handleNextScene = () => {
    setCurrentScene((prev) => {
      const currentIndex = SCENE_ORDER.indexOf(prev);
      return SCENE_ORDER[(currentIndex + 1) % SCENE_ORDER.length];
    });
  };

  return (
    <div
      id="multi-cinema-app"
      className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black overflow-x-hidden"
      style={{ fontFamily: "'Inter', 'Helvetica Regular', sans-serif" }}
    >
      {/* Unified Tanchun Scene: Khám Phá, Dreams, Cosmic, Spotlight */}
      <div key={`scene-${currentScene}`} className="animate-fade-rise w-full min-h-screen">
        <AsmeHero
          currentScene={currentScene}
          onOpenStudyNook={handleOpenStudyNook}
          onOpenFlashcards={handleOpenFlashcards}
          onOpenDashboard={handleOpenDashboard}
          onOpenWeather={handleOpenWeather}
          onSwitchTheme={handleNextScene}
          onSignUp={() => setIsSignUpOpen(true)}
        />
      </div>

      {/* Floating Bottom Control Bar to switch / pause / auto-alternate across 4 scenes */}
      <ThemeSwitcher
        currentScene={currentScene}
        onSelectScene={(scene) => setCurrentScene(scene)}
        isAutoCycle={isAutoCycle}
        onToggleAutoCycle={() => setIsAutoCycle(!isAutoCycle)}
        cycleIntervalSeconds={cycleIntervalSeconds}
        onOpenStudyNook={handleOpenStudyNook}
      />

      {/* Góc Học Tập & Deep Work Space Modal */}
      <StudyNookModal
        isOpen={isStudyNookOpen}
        onClose={() => setIsStudyNookOpen(false)}
      />

      {/* Thẻ Nhớ Thông Minh (Flashcard Deck & Memory System) */}
      <FlashcardModal
        isOpen={isFlashcardsOpen}
        onClose={() => setIsFlashcardsOpen(false)}
      />

      {/* Tổng Quan Nỗ Lực & Lịch Đốm Lửa Tháng (Dashboard) */}
      <DashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        onOpenStudyNook={handleOpenStudyNook}
      />

      {/* Dự Báo Thời Tiết (Weather Forecast System) */}
      <WeatherModal
        isOpen={isWeatherOpen}
        onClose={() => setIsWeatherOpen(false)}
        onOpenStudyNook={handleOpenStudyNook}
      />

      {/* Sign Up Confirmation & Email Capture Modal */}
      <SignUpModal
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
      />
    </div>
  );
};

export default App;
