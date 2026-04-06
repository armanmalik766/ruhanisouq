import React from 'react';
import { motion } from 'motion/react';
import founderImg from '../image.png';

export const FounderSection: React.FC = () => {
  return (
    <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-12 bg-[#0D4008]">
      <div className="max-w-7xl mx-auto py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={founderImg}
                alt="Muzafar Ruhani - Founder of Ruhani Souq"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-[#8BA870] flex items-center justify-center shadow-lg">
              <span className="text-white font-serif text-lg sm:text-2xl text-center leading-tight">Est.<br />2024</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="text-[#8BA870] uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4 block">Founder</span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-[1.1] mb-8">
              Muzafar<br />Ruhani
            </h3>
            <p className="text-base md:text-lg text-white/70 leading-relaxed mb-8">
              Muzafar Ruhani started Ruhani Souq with a clear vision — to spread awareness about Sunnah lifestyle and health. His goal is to make these products easily available in a modern and trusted way.
            </p>
            <blockquote className="border-l-2 border-[#8BA870] pl-6">
              <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-white/90 leading-snug">
                "I want to reconnect people with pure, simple, and meaningful products rooted in the Sunnah."
              </p>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
