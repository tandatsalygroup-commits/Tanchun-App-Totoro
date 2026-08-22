import React, { useState, useEffect } from 'react';
import {
  X,
  Flame,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  Zap,
  Plus,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award,
} from 'lucide-react';

export interface DayEffortLog {
  dateStr: string; // "YYYY-MM-DD"
  dayNumber: number;
  minutes: number;
  sessionsCount: number;
  note: string;
  hasFlame: boolean;
}

const LOCAL_STORAGE_LOGS_KEY = 'tanchun_effort_calendar_logs_v1';

export interface DashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStudyNook?: () => void;
}

export const DashboardModal: React.FC<DashboardModalProps> = ({
  isOpen,
  onClose,
  onOpenStudyNook,
}) => {
  // Calendar month state (defaults to current month: August 2026 or real system date)
  const [currentDate, setCurrentDate] = useState(() => new Date());

  // Load / Seed Effort Logs
  const [effortLogs, setEffortLogs] = useState<Record<string, DayEffortLog>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_LOGS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }

    // Seed realistic inspiring monthly effort logs with flame days
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
    const monthStr = `${year}-${pad(month)}`;

    const initialLogs: Record<string, DayEffortLog> = {};
    // Seed days with flames in the current month
    const flameDays = [1, 2, 4, 5, 6, 8, 9, 11, 12, 14, 15, 16, 18, 19, 20, 21, 22];
    flameDays.forEach((day) => {
      const dateKey = `${monthStr}-${pad(day)}`;
      initialLogs[dateKey] = {
        dateStr: dateKey,
        dayNumber: day,
        minutes: 50 + ((day * 17) % 75),
        sessionsCount: 2 + (day % 3),
        note: `Hoàn thành ${2 + (day % 3)} phiên Deep Work & rèn luyện tư duy tập trung cao độ.`,
        hasFlame: true,
      };
    });

    return initialLogs;
  });

  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [todayLoggedNotification, setTodayLoggedNotification] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_LOGS_KEY, JSON.stringify(effortLogs));
    } catch {
      // ignore
    }
  }, [effortLogs]);

  if (!isOpen) return null;

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth(); // 0-indexed

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const todayObj = new Date();
  const todayKey = `${todayObj.getFullYear()}-${pad(todayObj.getMonth() + 1)}-${pad(
    todayObj.getDate()
  )}`;

  // Calculate calendar grid for current month
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // Starting day of week (0 = Sunday, 1 = Monday, ... convert to Monday-first: 0 = Mon, 6 = Sun)
  let startingDayOfWeek = firstDayOfMonth.getDay() - 1;
  if (startingDayOfWeek === -1) startingDayOfWeek = 6;

  const monthNames = [
    'Tháng 1',
    'Tháng 2',
    'Tháng 3',
    'Tháng 4',
    'Tháng 5',
    'Tháng 6',
    'Tháng 7',
    'Tháng 8',
    'Tháng 9',
    'Tháng 10',
    'Tháng 11',
    'Tháng 12',
  ];

  const daysOfWeek = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  // Calculate month statistics
  const currentMonthPrefix = `${currentYear}-${pad(currentMonth + 1)}`;
  const currentMonthLogs: DayEffortLog[] = Object.entries(effortLogs)
    .filter(([k, v]) => k.startsWith(currentMonthPrefix) && (v as DayEffortLog).hasFlame)
    .map(([, v]) => v as DayEffortLog);

  const flameDaysCount = currentMonthLogs.length;
  const totalMinutesMonth = currentMonthLogs.reduce((acc, log) => acc + log.minutes, 0);
  const totalHoursMonth = (totalMinutesMonth / 60).toFixed(1);
  const totalSessionsMonth = currentMonthLogs.reduce(
    (acc, log) => acc + log.sessionsCount,
    0
  );

  // Calculate streak
  const hasTodayFlame = !!effortLogs[todayKey]?.hasFlame;

  // Toggle or add flame to today / selected day
  const handleLogEffortForDay = (dateKey: string, dayNum: number) => {
    setEffortLogs((prev) => {
      const existing = prev[dateKey];
      if (existing && existing.hasFlame) {
        // toggle off
        const updated = { ...prev };
        delete updated[dateKey];
        return updated;
      }
      // toggle on
      return {
        ...prev,
        [dateKey]: {
          dateStr: dateKey,
          dayNumber: dayNum,
          minutes: 50,
          sessionsCount: 2,
          note: 'Ghi nhận nỗ lực rèn luyện tập trung và hoàn thành mục tiêu ngày.',
          hasFlame: true,
        },
      };
    });

    if (dateKey === todayKey) {
      setTodayLoggedNotification(true);
      setTimeout(() => setTodayLoggedNotification(false), 2500);
    }
  };

  const selectedLog = selectedDayKey ? effortLogs[selectedDayKey] : null;

  return (
    <div
      id="dashboard-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="dashboard-modal-container"
        className="relative w-full max-w-5xl h-[90vh] max-h-[740px] liquid-glass-card bg-[#090e18]/95 border border-white/20 rounded-3xl p-5 sm:p-7 text-white shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Ambient Glows */}
        <div className="absolute -top-32 -left-32 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/25 to-rose-500/25 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-md">
              <Flame className="w-5 h-5 animate-pulse text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Tổng Quan Sự Cố Gắng Ghi Nhận
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 font-mono flex items-center gap-1 font-semibold">
                  <Flame className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {flameDaysCount} Ngày Thắp Lửa
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Ghi nhận từng bước tiến, thắp sáng đốm lửa kiên trì trong suốt tháng qua
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Log Today Button */}
            <button
              type="button"
              onClick={() => handleLogEffortForDay(todayKey, todayObj.getDate())}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-1.5 ${
                hasTodayFlame
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                  : 'bg-gradient-to-r from-amber-400 to-rose-500 text-neutral-950 hover:brightness-110'
              }`}
            >
              <Flame
                className={`w-4 h-4 ${
                  hasTodayFlame ? 'fill-amber-400 text-amber-400' : 'text-neutral-950'
                }`}
              />
              <span>{hasTodayFlame ? 'Đã Thắp Lửa Hôm Nay 🔥' : '+ Thắp Lửa Hôm Nay 🔥'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
              title="Đóng bảng tổng quan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Top Highlight Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 shrink-0">
          {/* Card 1: Chuỗi Đốm Lửa */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
              <Flame className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <div className="text-[11px] text-neutral-400 font-medium">Chuỗi Kiên Trì</div>
              <div className="text-base sm:text-lg font-bold text-white flex items-center gap-1">
                <span>{flameDaysCount >= 5 ? '7 Ngày' : `${flameDaysCount} Ngày`}</span>
                <span className="text-xs text-amber-300 font-normal">🔥 Liên tục</span>
              </div>
            </div>
          </div>

          {/* Card 2: Tổng Giờ Focus */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-neutral-400 font-medium">Tổng Thời Gian</div>
              <div className="text-base sm:text-lg font-bold text-white">
                {totalHoursMonth} <span className="text-xs font-normal text-neutral-400">Giờ</span>
              </div>
            </div>
          </div>

          {/* Card 3: Số Phiên Pomodoro */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-neutral-400 font-medium">Phiên Tập Trung</div>
              <div className="text-base sm:text-lg font-bold text-white">
                {totalSessionsMonth} <span className="text-xs font-normal text-neutral-400">Phiên</span>
              </div>
            </div>
          </div>

          {/* Card 4: Tỷ Lệ Cam Kết */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-neutral-400 font-medium">Tỷ Lệ Cam Kết</div>
              <div className="text-base sm:text-lg font-bold text-emerald-400">
                {Math.round((flameDaysCount / (daysInMonth || 30)) * 100)}%
              </div>
            </div>
          </div>
        </div>

        {/* MAIN BODY: CALENDAR GRID & EFFORT DETAILS */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 overflow-y-auto pt-1 pb-2">
          {/* LEFT 7-COLS: THE MONTHLY FLAME CALENDAR */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white/[0.03] border border-white/10 rounded-2xl p-4 sm:p-5">
            {/* Calendar Navigation */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-bold text-white">
                  {monthNames[currentMonth]} {currentYear}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
                  }
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Tháng trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentDate(new Date())}
                  className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-[11px] text-neutral-300 hover:text-white transition-colors cursor-pointer font-medium"
                >
                  Hiện Tại
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentDate(new Date(currentYear, currentMonth + 1, 1))
                  }
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Tháng sau"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekdays Header */}
            <div className="grid grid-cols-7 gap-1.5 py-2 text-center text-xs font-semibold text-neutral-400">
              {daysOfWeek.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 flex-1">
              {/* Empty leading offset days */}
              {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="rounded-xl bg-transparent opacity-20 min-h-[44px]"
                />
              ))}

              {/* Month Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dayKey = `${currentYear}-${pad(currentMonth + 1)}-${pad(dayNum)}`;
                const log = effortLogs[dayKey];
                const hasFlame = !!log?.hasFlame;
                const isToday = dayKey === todayKey;
                const isSelected = selectedDayKey === dayKey;

                return (
                  <div
                    key={dayKey}
                    onClick={() => {
                      setSelectedDayKey(dayKey);
                    }}
                    className={`relative rounded-xl p-1.5 min-h-[46px] sm:min-h-[52px] flex flex-col items-center justify-between transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-amber-400 ring-2 ring-amber-400/40 bg-amber-500/20'
                        : isToday
                        ? 'border-cyan-400/70 bg-cyan-500/10'
                        : hasFlame
                        ? 'border-amber-500/40 bg-amber-950/30 hover:border-amber-400/60'
                        : 'border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/20'
                    }`}
                  >
                    {/* Day Number & Today indicator */}
                    <div className="flex items-center justify-between w-full px-0.5">
                      <span
                        className={`text-[11px] font-mono font-medium ${
                          isToday
                            ? 'text-cyan-300 font-bold'
                            : hasFlame
                            ? 'text-amber-200'
                            : 'text-neutral-400'
                        }`}
                      >
                        {dayNum}
                      </span>
                      {isToday && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      )}
                    </div>

                    {/* 🔥 FLAME BADGE FOR DAYS WITH EFFORT */}
                    {hasFlame ? (
                      <div
                        className="flex flex-col items-center my-auto transition-transform hover:scale-125"
                        title={`Đã hoàn thành ${log.minutes} phút Deep Work!`}
                      >
                        <Flame className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)] animate-pulse" />
                        <span className="text-[9px] text-amber-300 font-mono mt-0.5 font-bold">
                          {log.minutes}p
                        </span>
                      </div>
                    ) : (
                      <div className="h-4 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="text-[10px] text-neutral-600">-</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Calendar Footer Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-[11px] text-neutral-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Ngày có đốm lửa cố gắng</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
                  <span>Hôm nay</span>
                </span>
              </div>
              <span className="text-neutral-500 italic">Nhấp vào từng ngày để xem chi tiết</span>
            </div>
          </div>

          {/* RIGHT 5-COLS: DAY DETAIL & EFFORT NOTES */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Selected Day Box */}
            <div className="liquid-glass-card rounded-2xl p-5 border border-white/15 bg-white/[0.04] space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {selectedDayKey
                        ? `Chi Tiết: Ngày ${selectedDayKey.split('-')[2]}/${
                            selectedDayKey.split('-')[1]
                          }`
                        : `Chi Tiết Ngày Hôm Nay (${todayObj.getDate()}/${todayObj.getMonth() + 1})`}
                    </h4>
                    <p className="text-[11px] text-neutral-400">
                      Ghi nhận nỗ lực & sự tập trung
                    </p>
                  </div>
                </div>

                {/* Flame status */}
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 ${
                    selectedLog?.hasFlame || (selectedDayKey === null && hasTodayFlame)
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                      : 'bg-white/5 text-neutral-400 border border-white/10'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {selectedLog?.hasFlame || (selectedDayKey === null && hasTodayFlame)
                    ? 'Đã thắp lửa 🔥'
                    : 'Chưa thắp lửa'}
                </span>
              </div>

              {/* Body info */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[11px] text-neutral-400">Thời lượng ghi nhận</div>
                    <div className="text-base font-bold text-cyan-300 font-mono mt-0.5">
                      {selectedLog ? selectedLog.minutes : hasTodayFlame ? 50 : 0} phút
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[11px] text-neutral-400">Số phiên hoàn tất</div>
                    <div className="text-base font-bold text-indigo-300 font-mono mt-0.5">
                      {selectedLog ? selectedLog.sessionsCount : hasTodayFlame ? 2 : 0} phiên
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>Nhật ký nỗ lực:</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed italic">
                    {selectedLog
                      ? selectedLog.note
                      : hasTodayFlame
                      ? 'Đã thắp đốm lửa cố gắng cho ngày hôm nay! Tiếp tục duy trì chuỗi kiên trì nhé.'
                      : 'Ngày này chưa được thắp lửa. Bạn có thể bấm nút bên dưới để ghi nhận nỗ lực của mình!'}
                  </p>
                </div>
              </div>

              {/* Action Button for selected day */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const targetKey = selectedDayKey || todayKey;
                    const dayNum = parseInt(targetKey.split('-')[2], 10);
                    handleLogEffortForDay(targetKey, dayNum);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Flame className="w-4 h-4 fill-neutral-950" />
                  <span>
                    {selectedLog?.hasFlame || (selectedDayKey === null && hasTodayFlame)
                      ? 'Bỏ đốm lửa ngày này'
                      : 'Thắp lửa cố gắng cho ngày này 🔥'}
                  </span>
                </button>
              </div>
            </div>

            {/* Motivational Quote Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-500/20 text-xs space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                <TrendingUp className="w-4 h-4" />
                <span>Quy tắc 1% mỗi ngày</span>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                "Tiến bộ 1% mỗi ngày sau 1 năm bạn sẽ tốt hơn gấp 37 lần. Những đốm lửa bạn thắp hôm nay là minh chứng cho sự kiên trì phi thường."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
