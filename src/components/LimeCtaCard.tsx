import React from 'react';
import { ArrowRight } from 'lucide-react';

export const LimeCtaCard: React.FC = () => {
  return (
    <section id="lime-cta-card" className="px-4 sm:px-14 pb-12">
      <div className="bg-[#D8F90A] rounded-[10px] px-6 sm:px-8 py-12 text-center shadow-lg">
        {/* Heading */}
        <h2
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-[#1E1E1E] text-[38px] sm:text-[52px] leading-[1.02] tracking-tight mb-3"
        >
          Ready to lead AI
          <br />
          at work?
        </h2>

        {/* Subtext */}
        <p className="text-[#1E1E1E] text-[16px] sm:text-[18px] leading-[1.5] mb-8 px-2 sm:px-4 font-normal">
          Enroll now and be the leader your team has been waiting for.
        </p>

        {/* Centered CTA button */}
        <div className="flex justify-center">
          <a
            href="#enroll"
            className="inline-flex items-center gap-3 bg-[#0A0A0A] text-white font-bold rounded-lg px-6 py-3 hover:bg-[#1E1E1E] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-md text-[16px]"
          >
            <span>Enroll Now</span>
            <ArrowRight className="w-5 h-5 text-[#DCFF00]" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
};
