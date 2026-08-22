import React from 'react';
import { Step } from './Step';
import { SolidButton } from './SolidButton';
import { Divider } from './Divider';

const steps = [
  'Learn how to spot AI opportunities that boost productivity across roles and deliver visible results.',
  'Build structures that support your team so AI efficiencies multiply across the organization.',
  'Gain the skills to drive culture change like securing buy-in and reducing resistance.',
  'Get frameworks to deliver AI pilots that prove impact fast and build credibility with measurable results.',
];

export const TransformSection: React.FC = () => {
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
    <section id="transform-section">
      {/* Heading */}
      <div className="px-6 sm:px-9 pb-8">
        <h2
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-center text-[36px] sm:text-[46px] leading-[1.05] tracking-tight text-[#F2F2F2]"
        >
          Transform how you lead with AI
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
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260419_065931_e3ca7b53-d32e-4ad5-81de-dc9d6fcfda6d.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>

      {/* Steps List */}
      <div className="px-6 sm:px-[76px] pb-10">
        <div className="max-w-[489px] mx-auto">
          {steps.map((text, idx) => (
            <Step key={idx} number={idx + 1} text={text} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center pb-14">
        <SolidButton label="Enroll Now" href="#enroll" />
      </div>

      <Divider />
    </section>
  );
};
