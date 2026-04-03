import React from 'react';
import { motion } from 'motion/react';
import { Contact } from '../components/Contact';
import { Gallery } from '../components/Gallery';

const Learn: React.FC = () => {
  return (
    <div className="bg-[#F4F7F2]">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/leaves-dark/1920/1080"
            alt="About Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-4xl sm:text-6xl md:text-[80px] lg:text-[100px] font-serif text-white tracking-tight leading-none text-center px-4"
        >
          About ruhanisouq
        </motion.h1>
      </section>

      {/* Commitment Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
          <div className="space-y-8">
            <div>
              <span className="text-[#8BA870] uppercase tracking-[0.3em] text-sm font-bold mb-4 block">About Us</span>
              <h2 className="text-3xl sm:text-4xl md:text-[64px] font-serif text-[#0D4008] leading-[1.1]">Our Commitment To You</h2>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/capsules-leaf/800/800"
                alt="Our Commitment"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:pt-16 xl:pt-32 space-y-8">
            <div className="text-base md:text-lg text-[#0D4008]/80 leading-relaxed space-y-6">
              <p>
                At ruhanisouq®, we believe wellness begins with purity, integrity, and transparency. Our mission is simple: to create supplements that meet the highest standards of quality and deliver results you can trust. Every formula is carefully crafted using clean, premium ingredients sourced from around the world and tested in the United States for purity and potency. From raw material selection to third-party verification, each step reflects our commitment to excellence and our promise of <strong className="text-[#0D4008]">"A Higher Standard."</strong>
              </p>
              <p>
                We focus on what truly matters—honest formulations, clear labeling, and products designed to support everyday wellness. Whether it's Ashwagandha, D-Mannose, or any of our other best-selling formulas, you can count on consistent quality backed by science and transparency. Trusted by over 160,000 verified customers on Amazon, we remain dedicated to earning that trust every single day.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <h3 className="text-2xl sm:text-3xl md:text-[42px] font-serif text-[#8BA870]">ruhanisouq — Rooted in Natural Balance.</h3>
        </div>
      </section>

      <Gallery />

      {/* Contact Section */}
      <Contact />
    </div>
  );
};

export default Learn;
