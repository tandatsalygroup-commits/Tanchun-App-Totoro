import React from 'react';
import { PrimaryButton } from './PrimaryButton';
import { Divider } from './Divider';

export const IntroSection: React.FC = () => {
  return (
    <section id="intro-section" className="text-center">
      {/* Intro copy */}
      <div className="px-6 sm:px-[78px] pb-8 pt-4">
        <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[#E8E8E8]">
          Built in collaboration with Microsoft, this certificate course gives you
          the toolkit to lead AI transformation across your organization. Learn
          to spot opportunities, launch AI pilots, and scale adoption grounded in
          responsible practices and proven frameworks.
        </p>
      </div>

      {/* CTA */}
      <div className="flex justify-center pb-14">
        <PrimaryButton label="Get Started" href="#get-started" />
      </div>

      <Divider />
    </section>
  );
};
