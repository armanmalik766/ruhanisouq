import React from 'react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/BestSellers';
import { Contact } from '../components/Contact';
import { productsList } from '../data/products';
import banner from '../backgroundBanner.png'

const Shop: React.FC = () => {
  return (
    <div>
      {/* Shop Hero */}
      <section className="relative h-[250px] sm:h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden bg-[#0D4008]">
        <div className="absolute inset-0 z-0">
          <img
            src={banner}
            alt="Shop Background"
            className="w-full h-full object-cover object-center"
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

      {/* Products */}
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
            className="text-3xl sm:text-4xl md:text-[64px] font-serif text-[#0D4008] leading-[1.1] mb-12 md:mb-20 max-w-4xl mx-auto"
          >
            Discover our finest collection of pure, Sunnah-inspired wellness.
          </motion.h2>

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
