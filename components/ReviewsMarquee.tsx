"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ReviewsMarquee() {
  const reviews = [
    { name: "Alexandra Taalman", rating: 5, text: "Lieve bediening goede uitleg van de gerechten." },
    { name: "Nadia Huisman", rating: 5, text: "We hadden een proeverij van vlees en groenten, wat een verrassing!" },
    { name: "Jeroen de Graaf", rating: 5, text: "Volgende keer als we weer in Leeuwarden zijn, gaan we er zeker eten." },
    { name: "Sander V", rating: 5, text: "Fantastisch authentiek eten en sfeer!" },
    { name: "Eline Bos", rating: 5, text: "De beste plek in het noorden voor Ethiopisch!" },
  ];

  return (
    <div className="w-full overflow-hidden bg-background py-16 -mt-16 pointer-events-none">
      <motion.div 
        className="flex w-[300%] items-center gap-8 px-4"
        animate={{ x: ["0%", "-33.333333%"] }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
      >
        {/* We map multiple times to ensure enough width for the parallax */}
        {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
          <div 
            key={i} 
            className="w-80 flex-shrink-0 bg-stone-50 border border-stone-200 p-6 rounded-xl shadow-sm flex flex-col gap-4"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, idx) => (
                  <svg key={idx} className="w-4 h-4 text-gojo-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <Image src="/google.svg" alt="Google" width={16} height={16} />
            </div>
            <p className="font-body text-gojo-text italic">&quot;{review.text}&quot;</p>
            <p className="font-body font-bold text-sm text-gojo-red mt-auto">- {review.name}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
