"use client";
import Marquee from "react-fast-marquee";

const LogoSVG = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <rect x="15" y="15" width="70" height="70" rx="12" fill="white" />
    <path d="M30 35h40M30 50h40M30 65h30" stroke="#B87333" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="72" cy="65" r="4" fill="#B87333"/>
  </svg>
);

export default function MarqueeSection() {
  return (
    <div className="py-2.5 md:py-6 bg-gradient-to-r from-[#a78f31] to-[#141111] my-6">
      <Marquee gradient={false} speed={150}>
        <span className="mx-6 text-xl font-semibold flex items-center gap-3">
          <LogoSVG />
          <span className="text-lg md:text-2xl font-bold text-white">Free Shipping on Orders Over $500</span>
        </span>

        <span className="mx-6 text-xl font-semibold flex items-center gap-3">
          <LogoSVG />
          <span className="text-lg md:text-2xl font-bold text-white">Buy More, Save More</span>
        </span>

        <span className="mx-6 text-xl font-semibold flex items-center gap-3">
          <LogoSVG />
          <span className="text-lg md:text-2xl font-bold text-white">Upgrade Your Home – Save 20%</span>
        </span>

        <span className="mx-6 text-xl font-semibold flex items-center gap-3">
          <LogoSVG />
          <span className="text-lg md:text-2xl font-bold text-white">Free Assembly on All Orders</span>
        </span>
        
        <span className="mx-6 text-xl font-semibold flex items-center gap-3">
          <LogoSVG />
          <span className="text-lg md:text-2xl font-bold text-white">Limited Time Offer – 15% Off</span>
        </span>
      </Marquee>
    </div>
  );
}
