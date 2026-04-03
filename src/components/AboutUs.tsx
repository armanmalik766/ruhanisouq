import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import banner1 from '../Banner1.webp';
import banner2 from '../Banner2.webp';
import banner3 from '../Banner3.webp';
export const AboutUs: React.FC = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="bg-[#F4F7F2] py-16 md:py-24 px-4 sm:px-6 md:px-8 text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <span className="text-primary/60 uppercase tracking-widest text-sm font-medium block">About Us</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-serif leading-[0.9] tracking-tight">
            Our Commitment<br />To You
          </h2>
          <div className="space-y-6 text-base md:text-lg font-light leading-relaxed opacity-90 max-w-xl">
            <p>
              At ruhanisouq®, we're driven by a commitment to quality, transparency, and accountability. Every product is crafted with care, following Good Manufacturing Practice (GMP) standards that meet and exceed industry expectations.
            </p>
            <p>
              We believe that purity begins with intention. From ingredient sourcing to final testing, every step is guided by science, integrity, and our dedication to creating supplements you can trust. Our team of experts meticulously reviews each formula to ensure safety, authenticity, and consistency because your trust means everything to us.
            </p>
          </div>
          <button className="btn-outline group">
            Learn More <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>

          <div className="pt-12 border-t border-primary/10">
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif italic leading-tight mb-4">
              "I built ruhanisouq to set a higher standard for supplements I would take myself and give to my family."
            </blockquote>
            <cite className="text-lg font-medium not-italic opacity-70">
              — Muzafar Ruhani, Founder of RuhaniSouq
            </cite>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="col-span-2 relative group overflow-hidden rounded-2xl bg-[#e8efe6]">
            <img
              src={banner1}
              alt="RuhaniSouq Banner"
              className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden group rounded-2xl bg-[#e8efe6]">
            <img
              src={banner2}
              alt="Ingredients"
              loading="lazy"
              className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden group rounded-2xl bg-[#e8efe6]">
            <img
              src={banner3}
              alt="Hands"
              loading="lazy"
              className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
