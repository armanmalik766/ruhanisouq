import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag, Star, Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { productsList, ProductDetailsType } from '../data/products';
import { useCart } from '../context/CartContext';

const BADGE_TYPES = ['Best Seller', 'Trending', 'Summer Special', 'New Launch'];

export const ProductCard: React.FC<{ product: ProductDetailsType; index: number }> = ({ product, index }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const isHomePage = location.pathname === '/';
  const isTarget = isHomePage && product.name.includes('Talbina');
  const badge = BADGE_TYPES[index % BADGE_TYPES.length];
  const rating = 4.7;
  const reviews = Math.floor(Math.random() * 100) + 50;
  const originalPrice = product.price * 1.5;
  const discount = Math.round((1 - product.price / originalPrice) * 100);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="bg-[#f3f3f3] lg:bg-white rounded-2xl lg:rounded-xl overflow-hidden group cursor-pointer relative border border-[#e8e8e8] shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Mobile: Horizontal Layout, Desktop: Vertical Layout */}
      <div className="flex flex-row lg:flex-col h-full">
        {/* Image Section */}
        <div className="relative bg-gradient-to-b from-gray-50 to-gray-100 w-[49%] sm:w-[46%] lg:w-full lg:aspect-square min-h-[210px] sm:min-h-[240px] lg:min-h-0 flex-shrink-0 lg:flex-shrink flex items-center justify-center overflow-hidden">
          <div 
            id={isTarget ? "product-target-talbina" : undefined}
            className={`relative z-10 w-full h-full flex items-center justify-center transition-opacity duration-300 ${isTarget ? 'opacity-0' : 'opacity-100'}`}
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-4/5 h-4/5 object-contain group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Badge - Mobile positioned on image, Desktop top-left */}
          <div className="absolute top-2 left-2 lg:top-3 lg:left-3 z-20 flex items-center gap-1.5 bg-gray-800 text-white px-3 py-1.5 lg:px-3 lg:py-1.5 rounded-full text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 lg:w-4 lg:h-4 fill-orange-500 text-orange-500" />
            {badge}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-3 sm:p-4 lg:p-4 flex flex-col flex-1 justify-between">
          {/* Top Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8f97a3] text-[11px] tracking-[0.08em] uppercase">Ruhanisouq</span>
              <div className="flex items-center gap-1 text-[#7d8592]">
                <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                <span className="text-xs font-medium">{rating}</span>
                <span className="text-xs">| {reviews}</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.2] lg:leading-[1.25] font-sans font-semibold text-gray-900 line-clamp-none lg:line-clamp-3 mb-2 lg:mb-2 lg:min-h-[72px]">
              {product.name}
            </h3>

            {/* Price Section */}
            <div className="flex items-center gap-1.5 mb-2 lg:mb-3 flex-wrap">
              <span className="text-[30px] sm:text-[28px] lg:text-[22px] leading-none font-bold text-gray-900">₹{product.price.toFixed(0)}</span>
              <span className="text-[9px] lg:text-[10px] leading-none text-gray-400 line-through">₹{originalPrice.toFixed(0)}</span>
              <span className="text-[9px] lg:text-[10px] leading-none font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-sm">{discount}% off</span>
            </div>

            <div className="mb-3 lg:mb-5" />
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              addToCart({
                ...product,
                quantity: 1,
                plan: 'One Time Purchase',
                finalPrice: product.price
              });
            }}
            className="w-full bg-gradient-to-r from-[#166B0E] to-[#0D4008] text-white py-2.5 sm:py-2.5 lg:py-3 px-3 font-bold hover:from-[#0D4008] hover:to-[#0A2805] transition-all text-sm lg:text-base flex items-center justify-center gap-2 group/btn rounded-[8px]"
          >
            ADD TO CART
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const BestSellers: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      if (w < 768) setSlidesToShow(1);
      else if (w < 1024) setSlidesToShow(2);
      else setSlidesToShow(4);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, productsList.length - slidesToShow);

  const next = useCallback(() => {
    if (!isMobile) setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
  }, [maxIndex, isMobile]);

  const prev = useCallback(() => {
    setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
  }, [maxIndex]);

  // Auto-scroll
  useEffect(() => {
    if (isPaused || maxIndex <= 0 || isMobile) return;
    intervalRef.current = setInterval(next, 3500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPaused, next, maxIndex, isMobile]);

  return (
    <section 
      className="pt-12 md:pt-20 pb-12 md:pb-20 px-4 sm:px-6 md:px-12 bg-white relative z-40" 
      style={{ background: '#fafafa' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto text-center mb-10 md:mb-16 relative z-20">
        <span className="text-[#0D4008] uppercase tracking-[0.3em] text-sm font-extrabold mb-3 block">Best Sellers</span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-gray-900">
          Our Best Sellers
        </h2>
        <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-6">
          Discover our most loved products, trusted by thousands of customers
        </p>
        <Link to="/shop" className="bg-gradient-to-r from-[#166B0E] to-[#0D4008] text-white px-6 sm:px-8 py-2.5 sm:py-3 text-sm font-bold hover:from-[#0D4008] hover:to-[#0A2805] transition-all inline-flex items-center justify-center gap-2 rounded-[8px]">
          Shop All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="max-w-[1400px] mx-auto relative">
        {/* Navigation Arrows */}
        {/* Navigation Arrows (Hidden on Mobile) */}
        {!isMobile && maxIndex > 0 && (
          <>
            <button
              onClick={prev}
              className="absolute -left-2 md:-left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-[#0D4008] hover:text-white hover:border-[#0D4008] transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute -right-2 md:-right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-[#0D4008] hover:text-white hover:border-[#0D4008] transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Track */}
        <div className="md:overflow-hidden">
          <div 
            className={`flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-6 ${!isMobile ? 'transition-transform duration-500 ease-out' : ''}`}
            style={{
              transform: !isMobile ? `translateX(-${currentIndex * (100 / slidesToShow)}%)` : 'none',
            }}
          >
            {productsList.map((product, index) => (
              <div 
                key={product.id} 
                className="w-full md:w-auto md:flex-shrink-0"
                style={{ width: !isMobile ? `calc(${100 / slidesToShow}% - ${(slidesToShow - 1) * 24 / slidesToShow}px)` : '100%' }}
              >
                <ProductCard product={product} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots (Hidden on Mobile) */}
        {!isMobile && maxIndex > 0 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === i ? 'bg-[#0D4008] w-8' : 'bg-[#0D4008]/20 w-2.5'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
