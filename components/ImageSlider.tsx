"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  { src: "/reviews/hf_20260410_104926_f8abff01-3c32-4423-a071-7be6e7378744 (1).png", alt: "Customer Review 1" },
  { src: "/reviews/hf_20260410_104953_a34698c7-c226-4625-849b-ab801f6b4159 (1).png", alt: "Customer Review 2" },
  { src: "/reviews/hf_20260410_105006_29a8fd84-cac3-42fc-a17b-82d1a39c388c (1).png", alt: "Customer Review 3" },
  { src: "/reviews/hf_20260410_105022_c8d1cdf3-78c1-472a-a16b-aa3b8c891860 (2).png", alt: "Customer Review 4" },
  { src: "/reviews/hf_20260410_105115_0bb4298a-aeba-48ad-bdf0-b6cd20a62c32 (1).png", alt: "Customer Review 5" },
  { src: "/reviews/hf_20260410_104907_1591dbf1-5b08-44bb-8d84-90b593863df4 (1).png", alt: "Customer Review 6" }
];

export default function ImageSlider() {
  return (
    <div className="overflow-hidden w-full pointer-events-none">
      <motion.div 
        className="flex gap-4 sm:gap-6 py-6 pl-4 w-max"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ ease: "linear", duration: 45, repeat: Infinity }}
      >
        {[...images, ...images].map((img, i) => (
          <div 
            key={i} 
            className="flex-none relative w-[80vw] sm:w-[400px] h-[300px] sm:h-[400px] rounded-xl overflow-hidden shadow-md transform transition-transform duration-300 hover:scale-[1.02] pointer-events-auto"
          >
            <Image 
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 80vw, 400px"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
