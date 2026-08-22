import React from 'react';
import { SolidButton } from './SolidButton';

export const RoadmapSection: React.FC = () => {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: x * 10, y: -y * 10, isHovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, isHovered: false });
  };

  return (
    <section id="roadmap-section">
      {/* Heading */}
      <div className="pb-7 px-6 sm:px-9">
        <h2
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-center text-[36px] sm:text-[46px] leading-[1.05] tracking-tight text-[#F2F2F2]"
        >
          Build your AI
          <br />
          transformation roadmap
        </h2>
      </div>

      {/* Video Card */}
      <div className="px-4 sm:px-[42px] pb-10" style={{ perspective: '1000px' }}>
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setTilt((prev) => ({ ...prev, isHovered: true }))}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: tilt.isHovered
              ? `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(1.02)`
              : 'rotateX(0deg) rotateY(0deg) scale(1)',
          }}
          className="block overflow-hidden rounded-[14px] group bg-black/40 shadow-lg transition-transform duration-300 ease-out cursor-pointer will-change-transform"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disableRemotePlayback
            {...{
              'webkit-playsinline': 'true',
              'x5-playsinline': 'true',
            }}
            className="w-full h-[280px] sm:h-[370px] object-cover rounded-[14px] transition-transform duration-500 group-hover:scale-[1.05]"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260417_110451_9f82b157-dc92-4a9f-a341-c25594ec20e1.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>

      {/* Paragraph */}
      <div className="px-6 sm:px-[78px] pb-8 text-center">
        <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[#E8E8E8]">
          You&apos;ll finish this hands-on course with a personal AI
          Transformation Plan: your playbook for pilot proposals, data strategy
          and governance. Use it to help secure buy-in, guide rollout, and scale
          adoption responsibly.
        </p>
      </div>

      {/* CTA */}
      <div className="flex justify-center pb-14">
        <SolidButton label="Learn More" href="#learn-more" />
      </div>
    </section>
  );
};
