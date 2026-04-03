import React from 'react';
import { motion } from 'motion/react';

const galleryImages = [
  "https://picsum.photos/seed/gal1/400/400",
  "https://picsum.photos/seed/gal2/400/400",
  "https://picsum.photos/seed/gal3/400/400",
  "https://picsum.photos/seed/gal4/400/400",
  "https://picsum.photos/seed/gal5/400/400",
  "https://picsum.photos/seed/gal6/400/400",
];

export const Gallery: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 md:mt-32 text-center"
    >
      <span className="text-primary/60 uppercase tracking-widest text-sm font-medium mb-4 block">Gallery</span>
      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-serif mb-8 md:mb-16 tracking-tight">Crafted With Care</h2>
      
      <div className="overflow-hidden w-full">
        <div className="flex gap-4 animate-scroll">
          {[...galleryImages, ...galleryImages].map((img, index) => (
            <div key={index} className="flex-shrink-0 w-36 h-36 sm:w-52 sm:h-52 md:w-64 md:h-64 overflow-hidden group">
              <img
                src={img}
                alt={`Gallery ${index}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
