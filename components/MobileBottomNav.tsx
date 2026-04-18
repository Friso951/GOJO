"use client";

import Link from "next/link";
import { Calendar, UtensilsCrossed } from "lucide-react";

export default function MobileBottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 pointer-events-none">
      {/* Deep Gradient & subtle blur background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent backdrop-blur-[4px] -z-10" />
      
      <div className="flex w-full items-center justify-center px-4 pb-4 pt-4 pointer-events-auto">
        {/* Left Side: Menu */}
        <Link 
          href="/menu" 
          className="flex-1 flex justify-center items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <div className="w-11 h-11 rounded bg-gold text-[#1a1a1a] flex items-center justify-center flex-shrink-0 shadow-lg">
            <UtensilsCrossed size={20} strokeWidth={2} />
          </div>
          <span className="text-white/90 font-body text-[15px] font-medium tracking-wide">Menu</span>
        </Link>

        {/* Center Divider */}
        <div className="w-[1px] h-10 bg-white/20 mx-2 flex-shrink-0"></div>

        {/* Right Side: Reserveren */}
        <Link 
          href="/reserveren" 
          className="flex-1 flex justify-center items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <div className="w-11 h-11 rounded bg-gold text-[#1a1a1a] flex items-center justify-center flex-shrink-0 shadow-lg">
            <Calendar size={20} strokeWidth={2} />
          </div>
          <span className="text-white/90 font-body text-[15px] font-medium tracking-wide">Reserveer</span>
        </Link>
      </div>
    </div>
  );
}
