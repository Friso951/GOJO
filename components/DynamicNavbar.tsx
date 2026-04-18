"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Calendar, UtensilsCrossed, X } from "lucide-react";

export default function DynamicNavbar() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHomePage = pathname === '/';
  const showSolidBackground = isScrolled || !isHomePage;

  // Amrit Palace logic: Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Check if we've scrolled down a bit to activate "scrolled" style
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Hide if scrolling down and past 150px
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        showSolidBackground || isMobileMenuOpen ? "bg-[#3B100F] shadow-lg py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 w-full flex justify-between items-center relative z-20">
        
        {/* Left Side: Logo & Main Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center transition-transform hover:scale-105">
            <Image src="/logo-v2.png" alt="Gojo Logo" width={40} height={40} className="object-contain" priority />
          </Link>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-sm font-body uppercase tracking-[2px] text-white hover:text-gojo-gold transition-colors duration-200">Home</Link>
            <Link href="/menu" className="text-sm font-body uppercase tracking-[2px] text-white hover:text-gojo-gold transition-colors duration-200">Menu</Link>
            <Link href="/over-ons" className="text-sm font-body uppercase tracking-[2px] text-white hover:text-gojo-gold transition-colors duration-200">Over Ons</Link>
            <Link href="/vacatures" className="text-sm font-body uppercase tracking-[2px] text-white hover:text-gojo-gold transition-colors duration-200">Vacatures</Link>
          </div>
        </div>

        {/* Right Side: Major Calls to Action with Icons (Amrit style) */}
        <div className="flex items-center 2xl:gap-8 gap-4">
          <Link 
            href="/menu" 
            className="group hidden sm:flex items-center gap-3 text-white hover:text-gojo-gold transition-colors"
          >
            <span className="text-sm font-body uppercase tracking-[2px] font-medium">Menu</span>
            <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center group-hover:bg-[#d68b1a] transition-colors shadow-md">
              <UtensilsCrossed size={18} />
            </div>
          </Link>
          
          <div className="hidden sm:block w-[1px] h-8 bg-white/20 mx-2"></div>
          
          <Link 
            href="/reserveren" 
            className="group hidden sm:flex items-center gap-3 text-white hover:text-gojo-gold transition-colors"
          >
            <span className="text-sm font-body uppercase tracking-[2px] font-medium whitespace-nowrap">Reserveren</span>
            <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center group-hover:bg-[#d68b1a] transition-colors shadow-md">
              <Calendar size={18} />
            </div>
          </Link>

          {/* Mobile/Tablet Hamburger Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex lg:hidden items-center gap-3 text-white hover:text-gojo-gold transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <X size={28} />
            ) : (
              <>
                <span className="text-[15px] font-body font-medium">Menu</span>
                <div className="flex flex-col gap-1.5 w-6">
                  <div className="w-full h-[1.5px] bg-current"></div>
                  <div className="w-full h-[1.5px] bg-current"></div>
                </div>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[70px] bg-[#3B100F] z-10 flex flex-col pt-12 px-8 lg:hidden h-[calc(100vh-70px)]"
          >
            <div className="flex flex-col space-y-8">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-headline tracking-wider text-white hover:text-gojo-gold transition-colors">HOME</Link>
              <Link href="/menu" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-headline tracking-wider text-white hover:text-gojo-gold transition-colors">MENU</Link>
              <Link href="/over-ons" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-headline tracking-wider text-white hover:text-gojo-gold transition-colors">OVER ONS</Link>
              <Link href="/vacatures" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-headline tracking-wider text-white hover:text-gojo-gold transition-colors">VACATURES</Link>
              <Link href="/reserveren" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-headline tracking-wider text-gojo-gold mt-8">RESERVEREN →</Link>
            </div>
            
            {/* Contact info at bottom */}
            <div className="mt-auto mb-12">
              <p className="font-body text-off-white/80 text-sm mb-2">Weerd 22, 8911 HM Leeuwarden</p>
              <p className="font-body text-off-white/80 text-sm">06 - 12345678</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
