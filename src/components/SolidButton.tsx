import React from 'react';

export interface SolidButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const SolidButton: React.FC<SolidButtonProps> = ({
  label,
  onClick,
  href = '#enroll',
  className = '',
}) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-block bg-white text-[#0A0A0A] font-bold rounded-lg px-8 py-3 hover:bg-[#E8E8E8] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer select-none text-[16px] shadow-sm ${className}`}
    >
      {label}
    </a>
  );
};
