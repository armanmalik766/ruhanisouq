import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShoppingBag, Play } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { productsList } from '../data/products';
import { useCart } from '../context/CartContext';

export const CatalogSection: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Pick a featured product with video
  const featuredProduct = productsList.find(p => p.videoUrls && p.videoUrls.length > 0) || productsList[0];
  const otherProducts = productsList.filter(p => p.id !== featuredProduct.id);

  return (
    <section className="bg-white py-16 md:py-24 px-4 sm:px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#4CAF50] uppercase tracking-[0.3em] text-xs font-bold mb-3 block">
            Our Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#0D4008] mb-4 leading-tight">
            Explore Our Collection
          </h2>
          <p className="text-[#0D4008]/60 text-sm md:text-base max-w-2xl mx-auto mb-8">
            Handpicked Sunnah-inspired products for your daily wellness routine
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#0D4008] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#0a3106] transition-all group text-sm sm:text-base"
          >
            View Full Catalog
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
          {/* Featured Product with Video - Takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 bg-[#F4F7F2] rounded-3xl overflow-hidden border border-[#0D4008]/5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 h-full">
              {/* Video Side */}
              <div className="relative bg-black aspect-[9/16] md:aspect-auto">
                {featuredProduct.videoUrls && featuredProduct.videoUrls[0] ? (
                  <iframe
                    src={featuredProduct.videoUrls[0]}
                    title={`${featuredProduct.name} Video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0D4008]">
                    <Play size={48} className="text-white/30" />
                  </div>
                )}
              </div>

              {/* Product Info Side */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[#4CAF50] text-xs font-bold uppercase tracking-wider mb-3 block">Featured</span>
                  <h3 className="text-xl md:text-2xl font-serif text-[#0D4008] mb-3 leading-tight">
                    {featuredProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-[#00853E]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <span className="text-[#0D4008]/50 text-sm">{featuredProduct.reviews.toLocaleString()} reviews</span>
                  </div>
                  <p className="text-[#0D4008]/60 text-sm leading-relaxed mb-6 line-clamp-3">
                    {featuredProduct.description[0]}
                  </p>

                  {/* Customer Review */}
                  <div className="bg-white rounded-xl p-4 mb-6 border border-[#0D4008]/5">
                    <p className="text-[#0D4008]/70 text-sm italic mb-2">
                      "MashaAllah, this product is amazing! My whole family loves it."
                    </p>
                    <span className="text-[#0D4008]/40 text-xs font-medium">— Fatima Z.</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-[#0D4008]">₹{featuredProduct.price}</span>
                    <span className="text-[#0D4008]/40 line-through text-lg">₹{featuredProduct.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => {
                      addToCart({
                        ...featuredProduct,
                        quantity: 1,
                        plan: 'One Time Purchase',
                        finalPrice: featuredProduct.price
                      });
                      navigate('/cart');
                    }}
                    className="w-full bg-gradient-to-r from-[#166B0E] to-[#0D4008] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-[#0D4008] hover:to-[#0A2805] transition-all text-sm"
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Product Preview Cards - Takes 2 columns */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-4 md:gap-6">
            {otherProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-[#F4F7F2] rounded-2xl p-4 md:p-5 flex items-center gap-4 border border-[#0D4008]/5 hover:border-[#4CAF50]/20 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl bg-white p-2 group-hover:scale-105 transition-transform">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[#0D4008] font-semibold text-sm md:text-base truncate mb-1">{product.name}</h4>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex text-[#00853E]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <span className="text-[#0D4008]/40 text-xs">{product.reviews.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#0D4008]">₹{product.price}</span>
                    <span className="text-[#0D4008]/40 text-xs line-through">₹{product.originalPrice}</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-[#0D4008]/30 group-hover:text-[#4CAF50] transition-colors shrink-0" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CatalogSection;
