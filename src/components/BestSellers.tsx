import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Lock, ChevronLeft, ChevronRight, Leaf, ShoppingBag } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { productsList, ProductDetailsType } from '../data/products';
import { useCart } from '../context/CartContext';

export const ProductCard: React.FC<{ product: ProductDetailsType; index: number }> = ({ product, index }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const isHomePage = location.pathname === '/';
  const isTarget = isHomePage && product.name.includes('Talbina');
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-[#1a401a] p-5 flex flex-col items-center text-center group border border-white/5 transition-all duration-300 h-[520px] rounded-[32px] cursor-pointer relative overflow-hidden"
    >
      {/* Top Section: Logo & Name */}
      <div className="w-full mb-3 flex flex-col items-center">
        <div className="mb-2 opacity-80 flex flex-col items-center">
          <Leaf size={18} className="mb-1 text-white" />
          <div className="text-[7px] font-serif font-bold tracking-tighter text-white uppercase flex flex-col items-center">
            <span className="text-[10px] leading-none">ruhanisouq</span>
            <span className="text-[3px] tracking-[0.4em] opacity-50 mt-0.5">A HIGHER STANDARD</span>
          </div>
        </div>
        <h3 className="text-sm font-serif leading-tight text-white px-1 min-h-[2.2rem] flex items-center justify-center">
          {product.name}
        </h3>
      </div>
      
      {/* Middle Section: Product Image */}
      <div className="flex-1 flex items-center justify-center relative w-full mb-3">
        <div 
          id={isTarget ? "product-target-talbina" : undefined}
          className={`relative z-10 w-full h-full flex items-center justify-center transition-opacity duration-300 ${isTarget ? 'opacity-0' : 'opacity-100'}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="max-h-[160px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)] group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Price Section */}
      <div className="mb-5">
        <span className="text-lg font-sans font-bold text-white">₹{product.price.toFixed(2)}</span>
      </div>

      {/* Footer Section: Buttons */}
      <div className="w-full grid grid-cols-2 gap-3" onClick={(e) => e.stopPropagation()}>
        <Link to={`/product/${product.id}`} className="flex items-center justify-center gap-2 py-3 px-2 border border-white/20 text-white/80 text-xs font-medium hover:bg-white/10 hover:text-white transition-all group/btn">
          Learn More <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            addToCart({
              ...product,
              quantity: 1,
              plan: 'One Time Purchase',
              finalPrice: product.price
            });
            navigate('/cart'); 
          }}
          className="flex items-center justify-center gap-2 py-3 px-2 bg-[#F4F7F2]/20 text-white text-xs font-medium hover:bg-[#F4F7F2] hover:text-[#0D4008] transition-all group/btn"
        >
          Add to Cart <ShoppingBag size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export const BestSellers: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current, 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 2,
          }
        }
      );

      // Content grid animation
      gsap.fromTo(contentRef.current,
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: 2,
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const itemsPerPage = {
    mobile: 1,
    tablet: 2,
    desktop: 4
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % productsList.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + productsList.length) % productsList.length);
  };

  return (
    <section ref={sectionRef} className="pt-20 md:pt-40 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 text-white relative z-0 scroll-mt-24" style={{ background: 'linear-gradient(180deg, #e8f0e4 0%, #f2f7f0 30%, #f9fbf8 60%, #ffffff 100%)' }}>
      <div ref={headingRef} className="max-w-7xl mx-auto text-center mb-8">
        <span className="text-[#2d6a2e] uppercase tracking-[0.3em] text-xs font-bold mb-3 block">Best Sellers</span>
        <h2 className="text-3xl md:text-[48px] font-serif mb-6 max-w-3xl mx-auto leading-[1] tracking-tight text-[#1a3a1a]">
          Setting a higher standard in purity, transparency, and quality
        </h2>
        <Link to="/shop" className="bg-[#1a5e1a] text-white px-8 py-2.5 text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#0D4008] transition-all group rounded-none mx-auto w-fit">
          Shop All <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
        </Link>
      </div>

      <div ref={contentRef} className="max-w-[1400px] mx-auto relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsList.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
