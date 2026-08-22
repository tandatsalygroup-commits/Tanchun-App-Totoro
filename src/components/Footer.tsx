import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Music2,
} from 'lucide-react';

const socialIcons = [
  { name: 'Facebook', Icon: Facebook, href: '#facebook' },
  { name: 'Twitter', Icon: Twitter, href: '#twitter' },
  { name: 'Instagram', Icon: Instagram, href: '#instagram' },
  { name: 'Youtube', Icon: Youtube, href: '#youtube' },
  { name: 'Linkedin', Icon: Linkedin, href: '#linkedin' },
  { name: 'TikTok', Icon: Music2, href: '#music' },
];

export const Footer: React.FC = () => {
  return (
    <footer
      id="email-footer"
      className="bg-[#080808] text-white pt-12 px-6 sm:px-10 text-center border-t border-white/5"
    >
      {/* Wordmark Link */}
      <div className="pb-8 flex justify-center">
        <a
          href="#home"
          className="text-[30px] font-bold tracking-tight text-white hover:text-[#DCFF00] transition-colors inline-block"
        >
          Design Rocket
        </a>
      </div>

      {/* Disclaimer Paragraph */}
      <p className="text-[12px] text-[#83837D] leading-[1.5] pb-8 max-w-[480px] mx-auto">
        Microsoft is a collaborator on this specific course. Microsoft does not endorse
        Design Rocket generally or other Design Rocket products.
      </p>

      {/* Divider */}
      <div className="flex justify-center pb-8" aria-hidden="true">
        <div className="h-px w-24 bg-white/20" />
      </div>

      {/* Social Icon Row */}
      <div className="flex justify-center items-center gap-3 sm:gap-5 pb-5">
        {socialIcons.map(({ name, Icon, href }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#1E1E1E] hover:border-white transition-colors cursor-pointer"
          >
            <Icon className="w-[18px] h-[18px]" />
          </a>
        ))}
      </div>

      {/* Unsubscribe Note */}
      <p className="text-[10px] text-[#83837D] pb-4 leading-[1.6] max-w-[460px] mx-auto">
        If you no longer want to receive updates on Design Rocket Certificates, you can unsubscribe at any time by clicking &ldquo;unsubscribe&rdquo; below.
      </p>

      {/* Link Row */}
      <div className="text-[12px] pb-3 text-neutral-400">
        <a href="#support" className="hover:underline text-white/90">Support</a>
        <span className="text-[#8F8E88] px-2">|</span>
        <a href="#privacy" className="hover:underline text-white/90">Privacy</a>
        <span className="text-[#8F8E88] px-2">|</span>
        <a href="#terms" className="hover:underline text-white/90">Terms</a>
        <span className="text-[#8F8E88] px-2">|</span>
        <a href="#unsubscribe" className="hover:underline text-white/90">Unsubscribe</a>
      </div>

      {/* Copyright Anchor */}
      <div className="pb-10">
        <a
          href="#address"
          className="text-[12px] text-white/80 hover:text-white inline-block transition-colors"
        >
          &copy;2026 Design Rocket, 660 4th Street #443, San Francisco, CA 94107 USA
        </a>
      </div>
    </footer>
  );
};
