import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onClick,
  href = '#enroll',
  className = '',
}) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex items-center gap-3 bg-[#DCFF00] text-[#0A0A0A] font-bold rounded-lg px-6 py-3 hover:bg-[#c9ea00] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer select-none text-[16px] shadow-sm ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
    </a>
  );
};
