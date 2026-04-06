import React from 'react';
import { motion } from 'motion/react';
import { Contact } from '../components/Contact';
import { Gallery } from '../components/Gallery';
import { Leaf, Heart, Sparkles } from 'lucide-react';
import { FounderSection } from '../components/FounderSection';

const Learn: React.FC = () => {
  return (
    <div className="bg-[#F9FAF7]">
      {/* Hero Section */}
      <section className="relative h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/leaves-dark/1920/1080"
            alt="About Background"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-[#0D4008]/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white/70 uppercase tracking-[0.4em] text-xs sm:text-sm font-medium mb-4 block"
          >
            Our Journey
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-[80px] lg:text-[100px] font-serif text-white tracking-tight leading-none"
          >
            About Ruhani Souq
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="w-20 h-[2px] bg-[#8BA870] mx-auto mt-6"
          />
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#8BA870] uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-6 block">About Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#0D4008] leading-[1.1] mb-8">
              Sunnah-Inspired Living
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#0D4008]/70 leading-relaxed max-w-3xl mx-auto">
              Ruhani Souq is a brand that brings Sunnah-inspired products into modern life. We focus on products that are healthy, natural, and beneficial, based on Islamic teachings. Our aim is to help people follow a simple and Sunnah-based lifestyle in today's world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-[0_4px_40px_rgba(13,64,8,0.06)] p-8 sm:p-12 md:p-16 lg:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-[#8BA870] uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4 block">Our Story</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#0D4008] leading-[1.1] mb-8">
                  How It All<br />Started
                </h3>
                <p className="text-base md:text-lg text-[#0D4008]/70 leading-relaxed mb-8">
                  Ruhani Souq was created to bring back the timeless value of Sunnah foods and products. In today's fast lifestyle, many people have moved away from natural and traditional ways. We want to reconnect people with pure, simple, and meaningful products.
                </p>
                <div className="w-16 h-[2px] bg-[#8BA870]" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-3 gap-4 sm:gap-6"
              >
                {[
                  { icon: Leaf, label: "Natural", desc: "Pure ingredients from nature" },
                  { icon: Heart, label: "Sunnah", desc: "Rooted in Islamic tradition" },
                  { icon: Sparkles, label: "Quality", desc: "Premium crafted products" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 sm:p-6 rounded-2xl bg-[#F4F7F2] border border-[#0D4008]/5">
                    <div className="w-12 h-12 rounded-full bg-[#0D4008]/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon size={20} className="text-[#0D4008]" />
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0D4008] mb-1">{item.label}</h4>
                    <p className="text-xs sm:text-sm text-[#0D4008]/60">{item.desc}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <FounderSection />

      {/* What We Offer Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-[#8BA870] uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4 block">What We Offer</span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#0D4008] leading-[1.1]">Our Products</h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Sunnah Foods",
                items: ["Talbina (barley-based food)", "Black seeds"],
                icon: "01",
              },
              {
                title: "Personal Care",
                items: ["Natural soaps", "Hair care products"],
                icon: "02",
              },
              {
                title: "Lifestyle Products",
                items: ["Daily-use Islamic wellness items"],
                icon: "03",
              },
            ].map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_4px_40px_rgba(13,64,8,0.06)] border border-[#0D4008]/5 hover:shadow-[0_8px_60px_rgba(13,64,8,0.1)] transition-shadow duration-500"
              >
                <span className="text-5xl sm:text-6xl font-serif text-[#0D4008]/10 font-bold block mb-6">{category.icon}</span>
                <h4 className="text-xl sm:text-2xl font-serif text-[#0D4008] mb-4">{category.title}</h4>
                <ul className="space-y-3">
                  {category.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-[#0D4008]/70 text-sm sm:text-base">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8BA870] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-16 md:py-24 px-4 bg-[#F4F7F2]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="w-12 h-[2px] bg-[#8BA870] mx-auto mb-8" />
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#0D4008] leading-snug">
            Rooted in Sunnah,<br />Made for Today.
          </h3>
          <div className="w-12 h-[2px] bg-[#8BA870] mx-auto mt-8" />
        </motion.div>
      </section>

      <Gallery />

      {/* Contact Section */}
      <Contact />
    </div>
  );
};

export default Learn;
