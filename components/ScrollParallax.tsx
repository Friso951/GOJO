"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollParallax({
  children,
  offsetAmount = "30vh", // Provide an explicit CSS unit value
  triggerPoint = "start start", // When to start animating. 'start start' means when top of container hits top of screen
  endPoint = "end start", // When to stop animating
  className = "",
}: {
  children: React.ReactNode;
  offsetAmount?: string;
  triggerPoint?: any;
  endPoint?: any;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [triggerPoint, endPoint],
  });

  // Calculate motion driven directly by scroll position
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", offsetAmount]);

  return (
    <div ref={ref} className={`w-full h-full ${className}`}>
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}
