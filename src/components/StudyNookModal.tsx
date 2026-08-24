import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  Headphones,
  CheckSquare,
  FileText,
  Clock,
  Maximize2,
  Minimize2,
  Flame,
  Lightbulb,
} from 'lucide-react';

interface StudyNookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CourseModule {
  id: string;
  title: string;
  duration: string;
  category: string;
  completed: boolean;
  notes: string;
  keyPoints: string[];
}

const INITIAL_MODULES: CourseModule[] = [
  {
    id: 'mod-1',
    title: 'Phát hiện Cơ hội Chuyển đổi AI & Tối ưu Năng suất',
    duration: '45 phút',
    category: 'Chiến lược AI',
    completed: true,
    notes: 'Tập trung vào 3 điểm nghẽn lớn nhất trong quy trình làm việc hằng ngày.',
    keyPoints: [
      'Xác định các tác vụ lặp đi lặp lại có giá trị cao',
      'Đánh giá tính khả thi và rủi ro đạo đức',
      'Xây dựng ma trận tác động / độ phức tạp',
    ],
  },
  {
    id: 'mod-2',
    title: 'Xây dựng Khung Quản trị & Đồng thuận Đội ngũ (Buy-In)',
    duration: '60 phút',
    category: 'Lãnh đạo & Văn hóa',
    completed: false,
    notes: 'Cách truyền thông giảm thiểu rào cản tâm lý từ nhân sự.',
    keyPoints: [
      'Chiến lược đối thoại cởi mở về vai trò của AI hỗ trợ',
      'Chính sách bảo mật dữ liệu và đạo đức AI nội bộ',
      'Thiết lập KPIs đo lường mức độ tiếp nhận công nghệ',
    ],
  },
  {
    id: 'mod-3',
    title: 'Thực thi Dự án Pilot AI & Đo lường Tác động Thực tế',
    duration: '55 phút',
    category: 'Thực thi & Tác động',
    completed: false,
    notes: 'Mô hình triển khai thử nghiệm trong 30 ngày.',
    keyPoints: [
      'Thiết kế pilot tinh gọn có thời hạn rõ ràng',
      'Thu thập phản hồi định tính và chỉ số định lượng',
      'Mở rộng quy mô từ nhóm nhỏ sang toàn doanh nghiệp',
    ],
  },
  {
    id: 'mod-4',
    title: 'Tư duy Sáng tạo Đỉnh cao trong Kỷ nguyên Tự động hóa',
    duration: '40 phút',
    category: 'Sáng tạo & Đổi mới',
    completed: false,
    notes: 'Khai phóng tiềm năng con người vượt trên thuật toán.',
    keyPoints: [
      'Kỹ năng đặt câu hỏi và phản biện đa chiều',
      'Kết hợp trực giác con người với tốc độ tính toán',
      'Xây dựng thương hiệu cá nhân dẫn đầu làn sóng mới',
    ],
  },
];

export const StudyNookModal: React.FC<StudyNookModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'timer' | 'curriculum' | 'notes' | 'ambient'>('timer');
  const [isMinimized, setIsMinimized] = useState(false);

  // Timer State
  const [timerMode, setTimerMode] = useState<'focus' | 'shortBreak' | 'longBreak'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(3);

  // Curriculum State
  const [modules, setModules] = useState<CourseModule[]>(() => {
    const saved = localStorage.getItem('velorah_study_modules');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_MODULES;
      }
    }
    return INITIAL_MODULES;
  });
  const [selectedModuleId, setSelectedModuleId] = useState<string>('mod-1');

  // Study Notes
  const [studyNotes, setStudyNotes] = useState<string>(() => {
    return (
      localStorage.getItem('velorah_study_notes') ||
      `# Nhật ký Học tập & Suy ngẫm Sâu (Deep Notes)

- Mục tiêu hôm nay: Hoàn thành bài đánh giá tác động AI cho dự án cá nhân.
- Ý tưởng đột phá: Sử dụng AI để tóm tắt các cuộc họp và giải phóng 2 giờ làm việc sâu mỗi ngày.
- Câu hỏi chiêm nghiệm: Làm thế nào để duy trì sự tập trung tuyệt đối giữa vô vàn xao nhãng số?`
    );
  });

  // Daily Tasks with localStorage persistence
  const [tasks, setTasks] = useState<{ id: string; text: string; done: boolean }[]>(() => {
    const saved = localStorage.getItem('tanchun_study_tasks_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return [
      { id: '1', text: 'Xem tài liệu Chuyên đề 2: Văn hóa AI & Quản trị', done: true },
      { id: '2', text: 'Thực hành 2 phiên Deep Work 25 phút không mạng xã hội', done: true },
      { id: '3', text: 'Phác thảo Roadmap Chuyển đổi số 2026', done: false },
      { id: '4', text: 'Ghi chú 3 bài học đắt giá vào sổ tay', done: false },
    ];
  });
  const [newTaskText, setNewTaskText] = useState('');

  // Web Audio Synth for Ambient Soundscapes
  const [activeSound, setActiveSound] = useState<'none' | 'alpha' | 'cosmic' | 'rain'>('none');
  const [volume, setVolume] = useState(0.5);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundNodesRef = useRef<{ [key: string]: any }>({});

  useEffect(() => {
    localStorage.setItem('velorah_study_modules', JSON.stringify(modules));
  }, [modules]);

  useEffect(() => {
    localStorage.setItem('velorah_study_notes', studyNotes);
  }, [studyNotes]);

  useEffect(() => {
    localStorage.setItem('tanchun_study_tasks_v1', JSON.stringify(tasks));
  }, [tasks]);

  // Timer Tick
  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (timerMode === 'focus') {
        setCompletedSessions((prev) => prev + 1);
        playChime();
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, timerMode]);

  const switchTimerMode = (mode: 'focus' | 'shortBreak' | 'longBreak') => {
    setTimerMode(mode);
    setIsRunning(false);
    if (mode === 'focus') setTimeLeft(25 * 60);
    if (mode === 'shortBreak') setTimeLeft(5 * 60);
    if (mode === 'longBreak') setTimeLeft(15 * 60);
  };

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime); // 528Hz love/clarity tone
      osc.frequency.exponentialRampToValueAtTime(432, ctx.currentTime + 1.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch {
      // Audio context might be restricted
    }
  };

  // Ambient Sound Synth Logic
  const toggleAmbientSound = (soundType: 'none' | 'alpha' | 'cosmic' | 'rain') => {
    stopAmbientSound();
    if (activeSound === soundType || soundType === 'none') {
      setActiveSound('none');
      return;
    }

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.25, ctx.currentTime);
      masterGain.connect(ctx.destination);

      if (soundType === 'alpha') {
        // Binaural 432Hz + 440Hz beat (8Hz Alpha state)
        const oscL = ctx.createOscillator();
        const oscR = ctx.createOscillator();
        oscL.type = 'sine';
        oscR.type = 'sine';
        oscL.frequency.value = 432;
        oscR.frequency.value = 440;

        oscL.connect(masterGain);
        oscR.connect(masterGain);
        oscL.start();
        oscR.start();
        soundNodesRef.current = { oscL, oscR, masterGain };
      } else if (soundType === 'cosmic') {
        // Deep warm drone
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 180;

        osc1.type = 'sawtooth';
        osc1.frequency.value = 55; // Low A
        osc2.type = 'triangle';
        osc2.frequency.value = 110;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(masterGain);
        osc1.start();
        osc2.start();
        soundNodesRef.current = { osc1, osc2, filter, masterGain };
      } else if (soundType === 'rain') {
        // Filtered pink-noise simulation
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.5;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 750;

        noise.connect(filter);
        filter.connect(masterGain);
        noise.start();
        soundNodesRef.current = { noise, filter, masterGain };
      }

      setActiveSound(soundType);
    } catch {
      setActiveSound('none');
    }
  };

  const stopAmbientSound = () => {
    try {
      if (soundNodesRef.current) {
        Object.values(soundNodesRef.current).forEach((node: any) => {
          if (node && typeof node.stop === 'function') {
            node.stop();
          }
          if (node && typeof node.disconnect === 'function') {
            node.disconnect();
          }
        });
        soundNodesRef.current = {};
      }
    } catch {
      // Clean teardown
    }
  };

  useEffect(() => {
    return () => {
      stopAmbientSound();
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleModuleCompletion = (id: string) => {
    setModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text: newTaskText.trim(), done: false },
    ]);
    setNewTaskText('');
  };

  const selectedModule = modules.find((m) => m.id === selectedModuleId) || modules[0];
  const progressPercent = Math.round(
    (modules.filter((m) => m.completed).length / modules.length) * 100
  );

  if (!isOpen) return null;

  // Minimized floating widget
  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50 animate-fade-rise">
        <div className="liquid-glass-card rounded-2xl p-4 flex items-center gap-4 border border-white/20 shadow-2xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-mono text-xs font-bold">
              {formatTime(timeLeft)}
            </div>
            <div>
              <p className="text-xs text-cyan-300 font-medium">Góc Học Tập Đang Mở</p>
              <p className="text-[11px] text-neutral-400">
                {isRunning ? 'Đang tập trung' : 'Tạm dừng'} • {activeSound !== 'none' ? 'Âm thanh: ' + activeSound : 'Không tiếng'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title={isRunning ? 'Tạm dừng' : 'Bắt đầu'}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Mở rộng"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              stopAmbientSound();
              onClose();
            }}
            className="p-2 rounded-lg hover:bg-red-500/20 text-neutral-400 hover:text-red-300 transition-colors"
            title="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="study-nook-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-rise"
    >
      <div
        id="study-nook-container"
        className="liquid-glass-card rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col border border-white/20 shadow-2xl text-neutral-100 overflow-hidden"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-sm">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  className="text-xl sm:text-2xl font-normal tracking-tight text-white"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Không Gian Học Tập & Deep Work
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-[10px] uppercase font-bold tracking-wider">
                  Velorah Focus
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Nơi rèn luyện khả năng tư duy sâu, học tập khóa học AI và duy trì dòng chảy sáng tạo.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Thu nhỏ xuống góc màn hình"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                stopAmbientSound();
                onClose();
              }}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 sm:px-8 py-3 border-b border-white/10 bg-black/20 overflow-x-auto text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setActiveTab('timer')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              activeTab === 'timer'
                ? 'bg-white text-neutral-950 shadow-md font-semibold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Đồng hồ Tập trung (Pomodoro)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('curriculum')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              activeTab === 'curriculum'
                ? 'bg-white text-neutral-950 shadow-md font-semibold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Giáo trình & Bài học ({progressPercent}%)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              activeTab === 'notes'
                ? 'bg-white text-neutral-950 shadow-md font-semibold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Ghi chú & Mục tiêu Ngày</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ambient')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              activeTab === 'ambient'
                ? 'bg-white text-neutral-950 shadow-md font-semibold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>Âm thanh Tĩnh lặng {activeSound !== 'none' && '• Đang phát'}</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* TAB 1: TIMER & DEEP WORK */}
          {activeTab === 'timer' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Interactive Circular Timer */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 rounded-3xl bg-white/[0.02] border border-white/10">
                {/* Timer Modes */}
                <div className="flex items-center gap-2 p-1.5 rounded-full bg-white/10 mb-8 text-xs">
                  <button
                    type="button"
                    onClick={() => switchTimerMode('focus')}
                    className={`px-4 py-1.5 rounded-full font-medium transition-all ${
                      timerMode === 'focus'
                        ? 'bg-cyan-400 text-neutral-950 font-bold shadow-xs'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Tập trung 25m
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTimerMode('shortBreak')}
                    className={`px-4 py-1.5 rounded-full font-medium transition-all ${
                      timerMode === 'shortBreak'
                        ? 'bg-cyan-400 text-neutral-950 font-bold shadow-xs'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Nghỉ ngắn 5m
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTimerMode('longBreak')}
                    className={`px-4 py-1.5 rounded-full font-medium transition-all ${
                      timerMode === 'longBreak'
                        ? 'bg-cyan-400 text-neutral-950 font-bold shadow-xs'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Nghỉ dài 15m
                  </button>
                </div>

                {/* Big Clock Display */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full flex flex-col items-center justify-center border-4 border-cyan-500/20 shadow-inner my-2">
                  <div
                    className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin-slow opacity-60"
                    style={{ animationDuration: '60s' }}
                  />
                  <span className="text-5xl sm:text-6xl font-mono font-bold tracking-tight text-white drop-shadow-md">
                    {formatTime(timeLeft)}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-cyan-300 mt-2 font-medium">
                    {timerMode === 'focus' ? 'Deep Work Session' : 'Rest & Recharge'}
                  </span>
                </div>

                {/* Timer Controls */}
                <div className="flex items-center gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setIsRunning(!isRunning)}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold text-sm shadow-lg hover:scale-105 transition-all cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" />
                        <span>Tạm Dừng</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Bắt Đầu Phiên Học</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => switchTimerMode(timerMode)}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
                    title="Đặt lại đồng hồ"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right: Focus Metrics & Motivation */}
              <div className="lg:col-span-6 space-y-5">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                      Chuỗi Tập Trung Hôm Nay
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-amber-300 font-semibold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      {completedSessions} Phiên Hoàn Tất
                    </span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (completedSessions / 4) * 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-400 mt-2">
                    Mục tiêu: 4 phiên Deep Work (100 phút chất lượng cao).
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/20">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-cyan-200">
                        Quy tắc 5 phút khởi động
                      </h4>
                      <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                        Khi cảm thấy xao nhãng, hãy chỉ cam kết tập trung 5 phút đầu tiên vào một tác vụ duy nhất. Trực giác sáng tạo sẽ tự động dẫn dắt bạn vào trạng thái thăng hoa (Flow state).
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick sound toggle bar */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Headphones className="w-4 h-4 text-cyan-300" />
                    <span className="text-xs text-neutral-300">Âm thanh bổ trợ tập trung:</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleAmbientSound('alpha')}
                      className={`px-3 py-1 rounded-full text-xs transition-colors ${
                        activeSound === 'alpha'
                          ? 'bg-cyan-400 text-neutral-950 font-bold'
                          : 'bg-white/10 text-neutral-300 hover:text-white'
                      }`}
                    >
                      Sóng Alpha
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleAmbientSound('rain')}
                      className={`px-3 py-1 rounded-full text-xs transition-colors ${
                        activeSound === 'rain'
                          ? 'bg-cyan-400 text-neutral-950 font-bold'
                          : 'bg-white/10 text-neutral-300 hover:text-white'
                      }`}
                    >
                      Tiếng Mưa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CURRICULUM & MODULES */}
          {activeTab === 'curriculum' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Module List */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <h3 className="text-sm font-semibold text-white">Danh sách Chuyên đề AI Leadership</h3>
                  <span className="text-xs text-cyan-300 font-mono">{progressPercent}% Hoàn thành</span>
                </div>

                {modules.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedModuleId(m.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      selectedModuleId === m.id
                        ? 'bg-white/15 border-cyan-400/50 shadow-md'
                        : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleModuleCompletion(m.id);
                      }}
                      className="mt-0.5 text-cyan-400 hover:text-cyan-300"
                    >
                      {m.completed ? (
                        <CheckCircle2 className="w-5 h-5 fill-cyan-400 text-neutral-950" />
                      ) : (
                        <Circle className="w-5 h-5 text-neutral-500" />
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-cyan-300 uppercase tracking-wider">
                          {m.category}
                        </span>
                        <span className="text-[11px] text-neutral-400">{m.duration}</span>
                      </div>
                      <h4
                        className={`text-sm font-medium mt-1 leading-snug ${
                          m.completed ? 'text-neutral-400 line-through' : 'text-white'
                        }`}
                      >
                        {m.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Module Detail */}
              <div className="lg:col-span-7 p-6 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold">
                      {selectedModule.category} • {selectedModule.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleModuleCompletion(selectedModule.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        selectedModule.completed
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{selectedModule.completed ? 'Đã hoàn tất bài học' : 'Đánh dấu hoàn tất'}</span>
                    </button>
                  </div>

                  <h3
                    className="text-2xl font-normal text-white mt-3 leading-tight"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {selectedModule.title}
                  </h3>

                  <div className="mt-6 space-y-3">
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Điểm kiến thức cốt lõi (Key Takeaways):
                    </h5>
                    <ul className="space-y-2">
                      {selectedModule.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-black/30 border border-white/10">
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                      Lời khuyên thực thi:
                    </h5>
                    <p className="text-xs text-neutral-300 italic">{selectedModule.notes}</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-neutral-400">Khóa học chứng chỉ hợp tác cùng Microsoft</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('timer');
                      switchTimerMode('focus');
                      setIsRunning(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-950 font-bold text-xs hover:bg-neutral-200 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Học ngay với Pomodoro</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STUDY NOTES & TO-DO TASKS */}
          {activeTab === 'notes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Daily Study Action Checklist */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-cyan-300" />
                    <span>Mục tiêu Hành động Hôm nay</span>
                  </h3>

                  <form onSubmit={addTask} className="flex gap-2 mb-4">
                    <input
                      type="text"
                      placeholder="Thêm mục tiêu học tập mới..."
                      value={newTaskText}
                      onChange={(e) => setNewTaskText(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-cyan-400 text-neutral-950 font-bold text-xs rounded-xl hover:bg-cyan-300"
                    >
                      Thêm
                    </button>
                  </form>

                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-colors cursor-pointer text-xs ${
                          task.done
                            ? 'bg-white/[0.02] border-white/5 text-neutral-500 line-through'
                            : 'bg-white/5 border-white/10 text-neutral-200 hover:bg-white/10'
                        }`}
                      >
                        <button type="button" className="text-cyan-400">
                          {task.done ? (
                            <CheckCircle2 className="w-4 h-4 fill-cyan-400 text-neutral-950" />
                          ) : (
                            <Circle className="w-4 h-4 text-neutral-500" />
                          )}
                        </button>
                        <span className="flex-1">{task.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Markdown Scratchpad */}
              <div className="lg:col-span-7 p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-300" />
                    <span>Sổ tay Chiêm nghiệm & Ý tưởng Sáng tạo</span>
                  </span>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Tự động lưu vào máy
                  </span>
                </div>
                <textarea
                  value={studyNotes}
                  onChange={(e) => setStudyNotes(e.target.value)}
                  rows={10}
                  className="w-full flex-1 p-4 bg-black/40 border border-white/10 rounded-xl text-xs sm:text-sm text-neutral-200 font-mono leading-relaxed focus:outline-none focus:border-cyan-400 resize-none"
                  placeholder="Ghi lại các chiêm nghiệm và ý tưởng đột phá của bạn tại đây..."
                />
              </div>
            </div>
          )}

          {/* TAB 4: AMBIENT SOUNDSCAPES */}
          {activeTab === 'ambient' && (
            <div className="max-w-2xl mx-auto space-y-6 text-center py-4">
              <div>
                <h3
                  className="text-3xl font-normal text-white"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Âm Thanh Của Sự Tĩnh Lặng & Tập Trung Sâu
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 mt-2">
                  Tần số sóng âm thuần khiết được tổng hợp trực tiếp bằng Web Audio API giúp xoa dịu tâm trí và kích hoạt trạng thái Deep Focus.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {/* Alpha Waves */}
                <div
                  onClick={() => toggleAmbientSound('alpha')}
                  className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col items-center gap-3 ${
                    activeSound === 'alpha'
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-lg scale-105'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Sóng Alpha (432Hz)</h4>
                  <p className="text-[11px] text-neutral-400 leading-tight">
                    Tần số vàng giúp cân bằng não bộ và nâng cao năng lực tiếp thu.
                  </p>
                  <span className="text-[11px] font-bold text-cyan-300 mt-1">
                    {activeSound === 'alpha' ? 'Đang phát' : 'Nhấn để bật'}
                  </span>
                </div>

                {/* Rain on Glass */}
                <div
                  onClick={() => toggleAmbientSound('rain')}
                  className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col items-center gap-3 ${
                    activeSound === 'rain'
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-lg scale-105'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Tiếng Mưa Trên Kính</h4>
                  <p className="text-[11px] text-neutral-400 leading-tight">
                    Âm thanh tự nhiên ấm áp, ngăn chặn các tiếng ồn xao nhãng xung quanh.
                  </p>
                  <span className="text-[11px] font-bold text-cyan-300 mt-1">
                    {activeSound === 'rain' ? 'Đang phát' : 'Nhấn để bật'}
                  </span>
                </div>

                {/* Cosmic Drone */}
                <div
                  onClick={() => toggleAmbientSound('cosmic')}
                  className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col items-center gap-3 ${
                    activeSound === 'cosmic'
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-lg scale-105'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Vũ Trụ Trầm Mặc</h4>
                  <p className="text-[11px] text-neutral-400 leading-tight">
                    Âm hưởng tần số trầm sâu tạo cảm giác như đang du hành giữa không gian tĩnh tại.
                  </p>
                  <span className="text-[11px] font-bold text-cyan-300 mt-1">
                    {activeSound === 'cosmic' ? 'Đang phát' : 'Nhấn để bật'}
                  </span>
                </div>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center justify-center gap-4 max-w-xs mx-auto pt-4">
                <button
                  type="button"
                  onClick={() => toggleAmbientSound('none')}
                  className="text-neutral-400 hover:text-white"
                  title="Tắt âm thanh"
                >
                  {activeSound === 'none' ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-cyan-400" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => {
                    const newVol = parseFloat(e.target.value);
                    setVolume(newVol);
                    if (soundNodesRef.current?.masterGain && audioCtxRef.current) {
                      soundNodesRef.current.masterGain.gain.setValueAtTime(
                        newVol * 0.25,
                        audioCtxRef.current.currentTime
                      );
                    }
                  }}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <span className="text-xs font-mono text-neutral-400 w-8">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
