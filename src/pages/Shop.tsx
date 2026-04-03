import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/BestSellers';
import { Contact } from '../components/Contact';
import { productsList } from '../data/products';

const categories = [
  "Best Sellers",
  "General Wellness",
  "Probiotic 3 IN 1",
  "Urinary and Digestive Health",
  "Energy and Performance"
];

const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Best Sellers");

  return (
    <div>
      {/* Shop Hero */}
      <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/capsules-macro/1920/1080" 
            alt="Shop Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-4xl sm:text-5xl md:text-[80px] font-serif text-white tracking-tight leading-none text-center px-4"
        >
          Best Sellers
        </motion.h1>
      </section>

      {/* Commitment & Filters */}
      <section className="bg-[#F4F7F2] py-12 md:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#0D4008]/60 uppercase tracking-[0.3em] text-xs font-bold mb-4 block"
          >
            Best Sellers
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-[64px] font-serif text-[#0D4008] leading-[1.1] mb-8 md:mb-12 max-w-4xl mx-auto"
          >
            ruhanisouq® is committed to quality assurance of our products
          </motion.h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 md:mb-20">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-sm font-medium transition-all duration-300 border ${
                  activeCategory === category 
                    ? "bg-[#8BA870] text-white border-[#8BA870]" 
                    : "bg-[#8BA870]/60 text-white border-transparent hover:bg-[#8BA870]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productsList.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </div>
  );
};

export default Shop;
