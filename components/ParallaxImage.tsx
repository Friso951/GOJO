"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  offset?: number; // How much percentage to move (e.g., 20 means it moves 20% of its height)
}

export default function ParallaxImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  offset = 15, 
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // To prevent gaps, the image is physically larger (100% + offset*2) and centered.
  // We translate it from -offset% to +offset%.
  const y = useTransform(scrollYProgress, [0, 1], [`-${offset}%`, `${offset}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 w-full"
        // Ensure the div is taller than the container by the total travel distance so it never clips
        style={Object.assign({ y }, { height: `calc(100% + ${offset * 2}%)`, top: `-${offset}%` })}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes={sizes}
        />
      </motion.div>
    </div>
  );
}
