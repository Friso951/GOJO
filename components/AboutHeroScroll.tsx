"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AboutHeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use 'start start' so it begins exactly when the page loads (or when section is at top)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Moves UP by 100vh to exit
  const textY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "-100vh"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Image animations: Use safe viewport percentages
  // Starts small (thumb), goes to 100% full screen
  const imageWidth = useTransform(scrollYProgress, [0, 1], ["25vw", "100vw"]);
  const imageHeight = useTransform(scrollYProgress, [0, 1], ["30vh", "100vh"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["20vh", "0vh"]);

  return (
    <section ref={containerRef} className="h-[250vh] w-full relative bg-[#E1DCCF]"> 
      <div className="sticky top-0 left-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* TEXT LAYER */}
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none mt-[-10vh]"
        >
           <h1 className="font-headline text-[12vw] md:text-[8vw] leading-none text-[#2D2D2D] mb-[-1vw]">
             ONS
           </h1>
           <div className="flex items-center justify-center gap-4 md:gap-12 w-full max-w-5xl px-4">
             <span className="text-[10px] md:text-xs uppercase tracking-widest font-body text-[#2D2D2D]/60 whitespace-nowrap">
               Sinds 2010
             </span>
             <h1 className="font-headline text-[16vw] md:text-[11vw] leading-none text-[#2D2D2D]">
               VERHAAL
             </h1>
             <span className="text-[10px] md:text-xs uppercase tracking-widest font-body text-[#2D2D2D]/60 whitespace-nowrap">
               In elke hap
             </span>
           </div>
           
           <p className="absolute bottom-[10vh] font-body text-xs md:text-sm text-[#2D2D2D]/80 max-w-md text-center px-4">
             Van onze familie naar de jouwe — meer dan een decennium de authentieke Ethiopische keuken vieren met passie en hart.
           </p>
        </motion.div>

        {/* EXPANDING IMAGE LAYER */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <motion.div 
            style={{ 
              width: imageWidth, 
              height: imageHeight,
              y: imageY
            }}
            className="relative shadow-2xl pointer-events-auto overflow-hidden bg-black/10"
          >
            <Image 
              src="/about-us-hero.png"
              alt="Ons Verhaal"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
