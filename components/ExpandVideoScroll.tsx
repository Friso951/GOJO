"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ExpandVideoScroll({
  children,
  className = "",
  id = "",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"], // Start when top enters viewport, finish when center is in center
  });

  // Calculate dynamic padding. Starts slightly thinner (3vw), ends at 0.
  const padding = useTransform(scrollYProgress, [0, 1], ["3vw", "0vw"]);

  return (
    <motion.section
      id={id}
      ref={ref}
      className={`relative w-full bg-[#FFF6E5] group ${className}`}
      style={{ padding }} // Apply dynamic padding
    >
      <div className="relative w-full h-[70vh] md:h-[85vh]">
        {children}
      </div>
    </motion.section>
  );
}
