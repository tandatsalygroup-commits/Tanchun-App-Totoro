import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  CheckCircle2,
  RotateCw,
  Search,
  BookOpen,
  Sparkles,
  Layers,
  Check,
  Brain,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';

export interface Flashcard {
  id: string;
  category: string;
  front: string; // Câu hỏi hoặc Thuật ngữ
  back: string; // Câu trả lời hoặc Ý nghĩa cốt lõi
  hint?: string;
  isRemembered: boolean;
  createdAt: number;
}

const DEFAULT_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'AI & Công Nghệ',
    front: 'Large Language Models (LLM) hoạt động theo nguyên lý cốt lõi nào?',
    back: 'LLM sử dụng kiến trúc Transformer với cơ chế Self-Attention để dự đoán xác suất từ tiếp theo (next-token prediction) dựa trên ngữ cảnh khổng lồ đã được huấn luyện.',
    hint: 'Gợi ý: Cơ chế chú ý (Attention Mechanism) và dự đoán chuỗi từ.',
    isRemembered: true,
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'fc-2',
    category: 'Tư Duy Sâu',
    front: 'Hiệu ứng Dunning-Kruger là gì và làm sao để vượt qua?',
    back: 'Hiện tượng tâm lý khi người mới bắt đầu thường tự tin thái quá về kiến thức của mình. Vượt qua bằng cách duy trì sự khiêm tốn trí tuệ (Intellectual Humility) và liên tục tìm kiếm phản biện.',
    hint: 'Gợi ý: Mối tương quan giữa mức độ hiểu biết và sự tự tin.',
    isRemembered: true,
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'fc-3',
    category: 'Tư Duy Sâu',
    front: 'Kỹ thuật Feynman (Feynman Technique) gồm những bước nào?',
    back: '1. Chọn khái niệm -> 2. Giải thích cho một đứa trẻ 10 tuổi -> 3. Xác định lỗ hổng kiến thức khi giải thích -> 4. Đơn giản hóa & dùng phép ẩn dụ trực quan.',
    hint: 'Gợi ý: Giải thích đơn giản nhất có thể.',
    isRemembered: false,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'fc-4',
    category: 'Học Tập Siêu Tốc',
    front: 'Spaced Repetition (Lặp lại ngắt quãng) tối ưu hóa việc ghi nhớ ra sao?',
    back: 'Ôn tập lại kiến thức ngay trước thời điểm não bộ sắp quên theo Đường cong quên lãng Ebbinghaus, giúp chuyển thông tin từ trí nhớ ngắn hạn sang trí nhớ dài hạn vĩnh viễn.',
    hint: 'Gợi ý: Đường cong quên lãng Ebbinghaus.',
    isRemembered: true,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'fc-5',
    category: 'AI & Công Nghệ',
    front: 'Prompt Engineering: Kỹ thuật Chain-of-Thought (CoT) là gì?',
    back: 'Yêu cầu mô hình AI giải thích từng bước suy luận trung gian (step-by-step) trước khi đưa ra câu trả lời cuối cùng, giúp tăng độ chính xác đáng kể trong các bài toán logic phức tạp.',
    hint: 'Gợi ý: "Hãy suy nghĩ từng bước một".',
    isRemembered: false,
    createdAt: Date.now() - 86400000 * 1,
  },
];

const LOCAL_STORAGE_KEY = 'tanchun_flashcards_vault_v1';

export interface FlashcardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlashcardModal: React.FC<FlashcardModalProps> = ({ isOpen, onClose }) => {
  const [cards, setCards] = useState<Flashcard[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return DEFAULT_FLASHCARDS;
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('Tất Cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'study' | 'deck' | 'create'>('study');

  // Form State for creating new flashcard
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newCategory, setNewCategory] = useState('Tư Duy Sâu');
  const [newHint, setNewHint] = useState('');
  const [showSavedNotification, setShowSavedNotification] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cards));
    } catch {
      // ignore
    }
  }, [cards]);

  if (!isOpen) return null;

  const categories = ['Tất Cả', 'AI & Công Nghệ', 'Tư Duy Sâu', 'Học Tập Siêu Tốc', 'Cá Nhân'];

  const filteredCards = cards.filter((card) => {
    const matchesCat = selectedCategory === 'Tất Cả' || card.category === selectedCategory;
    const matchesSearch =
      card.front.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.back.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const currentCard = filteredCards[activeCardIndex] || filteredCards[0];
  const rememberedCount = cards.filter((c) => c.isRemembered).length;

  const toggleRememberStatus = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isRemembered: !c.isRemembered } : c))
    );
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setActiveCardIndex((prev) => (prev + 1 < filteredCards.length ? prev + 1 : 0));
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setActiveCardIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredCards.length - 1));
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;

    const newCard: Flashcard = {
      id: `fc-custom-${Date.now()}`,
      category: newCategory,
      front: newFront.trim(),
      back: newBack.trim(),
      hint: newHint.trim() || undefined,
      isRemembered: false,
      createdAt: Date.now(),
    };

    setCards((prev) => [newCard, ...prev]);
    setNewFront('');
    setNewBack('');
    setNewHint('');
    setShowSavedNotification(true);
    setTimeout(() => {
      setShowSavedNotification(false);
      setViewMode('deck');
    }, 900);
  };

  const handleDeleteCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Bạn có chắc chắn muốn xóa thẻ nhớ này?')) {
      setCards((prev) => prev.filter((c) => c.id !== id));
      if (activeCardIndex >= filteredCards.length - 1) {
        setActiveCardIndex(Math.max(0, filteredCards.length - 2));
      }
    }
  };

  return (
    <div
      id="flashcard-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="flashcard-modal-container"
        className="relative w-full max-w-4xl h-[90vh] max-h-[720px] liquid-glass-card bg-[#0b121e]/95 border border-white/20 rounded-3xl p-5 sm:p-7 text-white shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Glow Accents */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/20 to-cyan-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Thẻ Nhớ Thông Minh (Flashcards)
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 font-mono">
                  {cards.length} Thẻ
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Lưu vào là nhớ mãi • Đã ghi nhớ:{' '}
                <span className="text-emerald-400 font-semibold">{rememberedCount}</span>/
                {cards.length} thẻ ({Math.round((rememberedCount / (cards.length || 1)) * 100)}%)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('study')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  viewMode === 'study'
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Lật Thẻ Ôn Luyện
              </button>
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  viewMode === 'deck'
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Danh Sách Thẻ
              </button>
              <button
                type="button"
                onClick={() => setViewMode('create')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  viewMode === 'create'
                    ? 'bg-amber-500/25 text-amber-200 border border-amber-400/40 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm Thẻ Mới</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
              title="Đóng Thẻ Nhớ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Bar & Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-400 text-neutral-950 font-bold shadow-md shadow-cyan-400/20'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveCardIndex(0);
              }}
              placeholder="Tìm kiếm thẻ nhớ..."
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
        </div>

        {/* MAIN BODY: 3 MODES */}

        {/* 1. LẬT THẺ ÔN LUYỆN (Study Mode) */}
        {viewMode === 'study' && (
          <div className="flex-1 flex flex-col justify-between overflow-y-auto py-2">
            {filteredCards.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <BookOpen className="w-12 h-12 text-neutral-500 mb-3" />
                <p className="text-neutral-300 font-medium">Chưa có thẻ nhớ nào trong danh mục này</p>
                <p className="text-xs text-neutral-500 mt-1">Hãy bấm "Thêm Thẻ Mới" để lưu kiến thức ngay!</p>
                <button
                  type="button"
                  onClick={() => setViewMode('create')}
                  className="mt-4 px-4 py-2 rounded-xl bg-cyan-400 text-black font-semibold text-xs cursor-pointer hover:bg-cyan-300 transition-colors"
                >
                  + Tạo thẻ đầu tiên
                </button>
              </div>
            ) : (
              <>
                {/* Progress Indicator */}
                <div className="flex items-center justify-between text-xs text-neutral-400 px-2 mb-2 shrink-0">
                  <span className="font-mono">
                    Thẻ {activeCardIndex + 1} / {filteredCards.length}
                  </span>
                  <span className="text-[11px] text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-400/20">
                    {currentCard.category}
                  </span>
                </div>

                {/* THE 3D FLIP CARD */}
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="relative flex-1 min-h-[260px] max-h-[360px] cursor-pointer group select-none transition-all duration-300"
                >
                  <div
                    className={`w-full h-full rounded-3xl p-6 sm:p-8 border transition-all duration-500 flex flex-col justify-between shadow-2xl relative overflow-hidden ${
                      isFlipped
                        ? 'bg-gradient-to-br from-[#121c2e] to-[#0d1624] border-cyan-400/50 shadow-cyan-500/15'
                        : 'bg-gradient-to-br from-[#161c2a] to-[#0c121d] border-white/20 group-hover:border-amber-400/40 shadow-black/40'
                    }`}
                  >
                    {/* Top status bar of the card */}
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        {isFlipped ? 'Mặt Sau: Đáp Án & Lời Giải' : 'Mặt Trước: Câu Hỏi / Thuật Ngữ'}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => toggleRememberStatus(currentCard.id, e)}
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                          currentCard.isRemembered
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm'
                            : 'bg-white/10 text-neutral-400 hover:text-white border border-white/15'
                        }`}
                        title="Đánh dấu đã ghi nhớ"
                      >
                        {currentCard.isRemembered ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Đã Nhớ Vững</span>
                          </>
                        ) : (
                          <>
                            <RotateCw className="w-3.5 h-3.5 text-neutral-400" />
                            <span>Cần Ôn Luyện</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Card Content */}
                    <div className="py-4 text-center my-auto">
                      {!isFlipped ? (
                        <div className="space-y-3">
                          <h4
                            style={{ fontFamily: "'Instrument Serif', serif" }}
                            className="text-2xl sm:text-3xl lg:text-4xl text-white leading-snug font-normal"
                          >
                            {currentCard.front}
                          </h4>
                          {currentCard.hint && (
                            <p className="text-xs text-neutral-400 italic">
                              💡 {currentCard.hint}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-3 animate-fade-rise">
                          <p className="text-base sm:text-lg text-cyan-100 leading-relaxed font-normal">
                            {currentCard.back}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom hint to flip */}
                    <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-3 border-t border-white/10">
                      <span className="flex items-center gap-1 text-neutral-400 group-hover:text-cyan-300 transition-colors">
                        <RotateCw className="w-3.5 h-3.5" />
                        Nhấp vào thẻ để {isFlipped ? 'xem câu hỏi' : 'lật đáp án'}
                      </span>

                      <span className="text-[10px] text-neutral-500">
                        Đã tạo: {new Date(currentCard.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Navigation Buttons */}
                <div className="flex items-center justify-between gap-3 pt-4 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className="flex-1 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Thẻ Trước</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleRememberStatus(currentCard.id)}
                    className={`py-2.5 px-6 rounded-2xl text-xs font-bold transition-all active:scale-95 cursor-pointer flex items-center gap-2 ${
                      currentCard.isRemembered
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : 'bg-cyan-400 text-neutral-950 hover:bg-cyan-300 shadow-md shadow-cyan-400/25'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{currentCard.isRemembered ? 'Đã Thuộc ✅' : 'Đánh Dấu Đã Nhớ'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="flex-1 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Thẻ Tiếp Theo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* 2. DANH SÁCH TOÀN BỘ THẺ (Deck List Mode) */}
        {viewMode === 'deck' && (
          <div className="flex-1 overflow-y-auto pr-1 py-2 space-y-3">
            {filteredCards.length === 0 ? (
              <div className="text-center py-12 text-neutral-400 text-sm">
                Không tìm thấy thẻ nào phù hợp với từ khóa.
              </div>
            ) : (
              filteredCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 font-medium">
                        {card.category}
                      </span>
                      {card.isRemembered && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium flex items-center gap-1">
                          <Check className="w-3 h-3" /> Đã nhớ
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-white">{card.front}</div>
                    <div className="text-xs text-neutral-400 line-clamp-2">{card.back}</div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCardIndex(idx);
                        setViewMode('study');
                        setIsFlipped(false);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      Lật Thẻ
                    </button>
                    <button
                      type="button"
                      onClick={(e) => toggleRememberStatus(card.id, e)}
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${
                        card.isRemembered
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                          : 'bg-white/5 text-neutral-400 hover:text-white border border-white/10'
                      }`}
                      title="Chuyển trạng thái nhớ"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteCard(card.id, e)}
                      className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                      title="Xóa thẻ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 3. THÊM THẺ MỚI (Create Mode) */}
        {viewMode === 'create' && (
          <div className="flex-1 overflow-y-auto py-2 pr-1">
            <form onSubmit={handleCreateCard} className="space-y-4 max-w-2xl mx-auto">
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-200 flex items-center gap-3">
                <Brain className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>
                  Mọi kiến thức bạn lưu tại đây sẽ được hệ thống lưu trữ vĩnh viễn trên trình duyệt và sẵn sàng ôn tập bất cứ lúc nào!
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Chuyên mục <span className="text-cyan-400">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Tư Duy Sâu', 'AI & Công Nghệ', 'Học Tập Siêu Tốc', 'Tiếng Anh & Thuật Ngữ', 'Cá Nhân'].map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          newCategory === cat
                            ? 'bg-cyan-400 text-neutral-950 font-bold'
                            : 'bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Mặt trước: Câu hỏi / Thuật ngữ muốn nhớ <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="Ví dụ: Quy tắc 80/20 (Pareto Principle) là gì?"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Mặt sau: Câu trả lời / Định nghĩa cô đọng <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  placeholder="Ví dụ: 80% kết quả xuất phát từ 20% nguyên nhân cốt lõi. Hãy tập trung 20% công việc quan trọng nhất tạo ra giá trị lớn nhất."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Gợi ý nhớ nhanh (Tùy chọn)
                </label>
                <input
                  type="text"
                  value={newHint}
                  onChange={(e) => setNewHint(e.target.value)}
                  placeholder="Ví dụ: Tập trung vào 20% hành động trọng tâm..."
                  className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-500 text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              {showSavedNotification && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs flex items-center justify-center gap-2 animate-fade-rise">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã lưu thành công vào ngân hàng Thẻ Nhớ!</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode('deck')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-neutral-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold text-xs transition-all shadow-lg active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <Bookmark className="w-4 h-4" />
                  <span>Lưu Thẻ Nhớ Này</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
