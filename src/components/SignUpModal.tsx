import React, { useState } from 'react';
import { X, Mail, CheckCircle2, Sparkles, ArrowRight, Smile, HeartHandshake } from 'lucide-react';

export interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'ask' | 'form' | 'success'>('ask');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep('ask');
      setEmail('');
      setName('');
    }, 300);
  };

  const handleConfirmYes = () => {
    setStep('form');
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
    }, 600);
  };

  return (
    <div
      id="signup-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-rise"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div
        id="signup-modal-card"
        className="relative w-full max-w-md liquid-glass-card bg-[#0b101b]/90 border border-white/20 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
      >
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: "Mầy Muốn Đăng Kí Thật Á" */}
        {step === 'ask' && (
          <div className="flex flex-col items-center text-center space-y-6 pt-2">
            <div className="w-16 h-16 rounded-full bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-inner">
              <Smile className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h3
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="text-3xl sm:text-4xl text-white tracking-tight leading-tight"
              >
                Mầy Muốn Đăng Kí Thật Á?
              </h3>
              <p className="text-sm text-neutral-300 max-w-xs mx-auto leading-relaxed">
                Nghĩ kỹ chưa đó nha, ở đây toàn nội dung sâu sắc, không giật tít, không rác thôi á!
              </p>
            </div>

            {/* Choices */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full pt-2">
              <button
                type="button"
                onClick={handleConfirmYes}
                className="w-full py-3 px-5 rounded-full bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Có, đăng ký luôn!</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-neutral-300 hover:text-white text-sm font-medium transition-all active:scale-95 cursor-pointer"
              >
                Thôi, tui bấm nhầm
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Email Form */}
        {step === 'form' && (
          <div className="flex flex-col space-y-5 pt-1 animate-fade-rise">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Điền Thông Tin Email</h4>
                <p className="text-xs text-neutral-400">Nhập email để nhận bản tin Tanchun</p>
              </div>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4 pt-1">
              <div>
                <label className="block text-xs text-neutral-300 mb-1.5 font-medium">
                  Tên hoặc Biệt danh (Tùy chọn)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Hoàng Nam..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-300 mb-1.5 font-medium">
                  Địa chỉ Email <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email.cua.ban@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('ask')}
                  className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-neutral-300 transition-colors cursor-pointer"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 px-5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold text-sm transition-all shadow-lg active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Đang lưu...</span>
                  ) : (
                    <>
                      <span>Xác Nhận Đăng Ký</span>
                      <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: Success Confirmation */}
        {step === 'success' && (
          <div className="flex flex-col items-center text-center space-y-4 pt-2 animate-fade-rise">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-lg">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-2xl font-bold text-white">Đăng Ký Thành Công!</h4>
              <p className="text-sm text-neutral-300 max-w-xs mx-auto">
                Email <span className="text-cyan-300 font-semibold">{email}</span> đã được ghi nhận. Chào mừng bạn đến với cộng đồng <span className="font-semibold text-white">Tanchun</span>!
              </p>
            </div>

            <div className="pt-3 w-full">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3 px-5 rounded-full bg-white/15 hover:bg-white/20 border border-white/20 text-white font-medium text-sm transition-all active:scale-95 cursor-pointer"
              >
                Tuyệt vời, đóng lại nhé
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
