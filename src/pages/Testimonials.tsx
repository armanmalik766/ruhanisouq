import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { Contact } from '../components/Contact';
import talbina from '../talbina.webp';
import shampoo from '../shampoo.webp';
import soap from '../soap.webp';
import kalonji from '../kalonji.webp';

const testimonials = [
  {
    id: 1,
    product: 'Ruhani Talbina',
    rating: 5,
    quote: "Made from pure barley as described in the Sunnah. I drink it every morning — it soothes my stomach, boosts my energy, and keeps me calm. My whole family loves it. Best quality talbina I've found!",
    author: 'Ayesha Noor',
    amazonRating: 4.9,
    amazonCount: '15K+',
    image: talbina
  },
  {
    id: 2,
    product: 'Ruhani Herbal Shampoo',
    rating: 5,
    quote: "My hair feels thicker, shinier, and healthier after just two weeks. The herbal ingredients are gentle on my scalp — no more itching or dryness. I'll never go back to chemical shampoos again!",
    author: 'Sarah Malik',
    amazonRating: 4.8,
    amazonCount: '22K+',
    image: shampoo
  },
  {
    id: 3,
    product: 'Ruhani Natural Soap',
    rating: 5,
    quote: "Incredibly gentle yet effective. I switched from chemical soaps and the difference is night and day — no dryness, no irritation, just clean and nourished skin. The natural fragrance is lovely too.",
    author: 'Amina Rehman',
    amazonRating: 4.7,
    amazonCount: '18K+',
    image: soap
  },
  {
    id: 4,
    product: 'Ruhani Kalonji Oil',
    rating: 5,
    quote: "The purest kalonji oil I've ever used — cold-pressed and authentic. I take a spoonful with honey every morning and use it on my hair. My immunity has improved and hair fall reduced dramatically!",
    author: 'Farhan Khan',
    amazonRating: 4.6,
    amazonCount: '12K+',
    image: kalonji
  }
];

const Testimonials: React.FC = () => {
  return (
    <div className="bg-[#F4F7F2] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000" 
            alt="Testimonials Background" 
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#0D4008]/40" />
        </div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-4xl sm:text-5xl md:text-[70px] lg:text-[90px] font-serif text-[#F4F7F2] tracking-tight leading-none text-center px-4"
        >
          Testimonials
        </motion.h1>
      </section>

      {/* Testimonials List */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-16 md:space-y-24">
        {testimonials.map((t, index) => (
          <motion.div 
            key={t.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-20"
          >
            {/* Image */}
            <div className="w-full lg:w-[400px] shrink-0">
              <div className="aspect-[4/5] rounded-[32px] overflow-hidden bg-[#e8efe6] shadow-lg relative group p-6">
                <img 
                  src={t.image} 
                  alt={t.product} 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-sans text-[#4CAF50] mb-3">{t.product}</h3>
                <div className="flex gap-1 text-[#00853E]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>

              <p className="text-xl sm:text-[28px] md:text-[36px] font-serif text-[#0D4008] leading-[1.2] font-light">
                {t.quote}
              </p>

              <div>
                <p className="text-[#8BA870] italic text-lg">{t.author}</p>
                
                {/* Amazon Rating block */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="text-2xl font-bold tracking-tighter text-[#0D4008]">amazon</div>
                  <span className="font-bold text-[#0D4008] text-lg">{t.amazonRating}</span>
                  <div className="flex gap-0.5 text-[#00853E]">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        fill={i < Math.floor(t.amazonRating) ? "currentColor" : "transparent"} 
                        strokeWidth={i < Math.floor(t.amazonRating) ? 0 : 2} 
                        className={i >= Math.floor(t.amazonRating) ? "text-[#00853E]" : ""} 
                      />
                    ))}
                  </div>
                  <span className="text-[#8BA870] text-sm">({t.amazonCount})</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Main Contact Section */}
      <Contact />
    </div>
  );
};

export default Testimonials;
