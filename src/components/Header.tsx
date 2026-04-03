import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ShoppingCart, User, ChevronDown, Leaf, ArrowRight, Video, Star, HelpCircle, Menu, X } from 'lucide-react';
import { productsList } from '../data/products';
import { useCart } from '../context/CartContext';

const shopCategories = [
  { name: "Best Sellers", active: true },
  { name: "General Wellness", active: false },
  { name: "Urinary and Digestive Health", active: false },
  { name: "Energy and Performance", active: false },
  { name: "Probiotic 3 IN 1", active: false },
  { name: "Shop All", active: false },
];

export const Header: React.FC = () => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isLearnOpen, setIsLearnOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileShopExpanded, setMobileShopExpanded] = useState(false);
  const [mobileLearnExpanded, setMobileLearnExpanded] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const isSolidHeader = location.pathname.startsWith('/product') || location.pathname === '/cart';
  
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 100], isSolidHeader ? ['rgba(13, 64, 8, 1)', 'rgba(13, 64, 8, 1)'] : ['rgba(13, 64, 8, 0)', 'rgba(13, 64, 8, 0.95)']);
  const backdropBlur = useTransform(scrollY, [0, 100], isSolidHeader ? ['blur(0px)', 'blur(0px)'] : ['blur(0px)', 'blur(12px)']);
  const paddingY = useTransform(scrollY, [0, 100], isSolidHeader ? ['12px', '12px'] : ['20px', '12px']);
  const borderBottomColor = useTransform(scrollY, [0, 100], isSolidHeader ? ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.1)'] : ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.1)']);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileShopExpanded(false);
    setMobileLearnExpanded(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor, backdropBlur, paddingY, borderBottom: '1px solid', borderBottomColor }}
        className="fixed top-0 left-0 right-0 z-[200] px-3 sm:px-6 md:px-12 flex items-center justify-between h-14 sm:h-16 md:h-20"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5 sm:gap-2 md:gap-3 group cursor-pointer min-w-0 md:min-w-[200px]">
          <Leaf size={20} className="text-white group-hover:rotate-12 transition-transform flex-shrink-0 sm:w-6 sm:h-6 md:w-8 md:h-8" />
          <div className="flex flex-col">
            <span className="text-base sm:text-xl md:text-3xl font-serif font-bold tracking-tight text-white uppercase leading-none">ruhanisouq</span>
            <span className="text-[5px] sm:text-[6px] md:text-[8px] tracking-[0.3em] text-white/60 uppercase mt-0.5">A HIGHER STANDARD</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-12 text-base font-medium text-white">
          <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
          <div 
            className="flex items-center gap-1 cursor-pointer hover:text-white/70 transition-colors relative h-20"
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
          >
            <Link to="/shop" className="flex items-center gap-1">
              Shop <ChevronDown size={16} className={`transition-transform duration-300 ${isShopOpen ? 'rotate-180' : ''}`} />
            </Link>
          </div>
          <div 
            className="flex items-center gap-1 cursor-pointer hover:text-white/70 transition-colors relative h-20"
            onMouseEnter={() => setIsLearnOpen(true)}
            onMouseLeave={() => setIsLearnOpen(false)}
          >
            <Link to="/learn" className="flex items-center gap-1">
              Learn <ChevronDown size={16} className={`transition-transform duration-300 ${isLearnOpen ? 'rotate-180' : ''}`} />
            </Link>

            <AnimatePresence>
              {isLearnOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-20 left-1/2 -translate-x-1/2 w-64 bg-[#0D4008] border border-white/10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-2 z-50 pointer-events-auto"
                >
                  <Link to="/about" className="flex items-center gap-3 px-6 py-3 hover:bg-white/10 transition-colors text-white">
                    <Leaf size={18} />
                    <span className="text-sm font-medium">About Natural Life Labs</span>
                  </Link>
                  <Link to="/videos" className="flex items-center gap-3 px-6 py-3 hover:bg-white/10 transition-colors text-white">
                    <Video size={18} />
                    <span className="text-sm font-medium">Videos</span>
                  </Link>
                  <Link to="/testimonials" className="flex items-center gap-3 px-6 py-3 hover:bg-white/10 transition-colors text-white">
                    <Star size={18} />
                    <span className="text-sm font-medium">Testimonials</span>
                  </Link>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link to="/contact" className="hover:text-white/70 transition-colors">Contact Us</Link>
        </nav>

        {/* Right Side: Cart + Login + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-10 text-white md:min-w-[200px] justify-end">
          <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-white/70 transition-colors text-base font-medium">
            <User size={22} />
            <span>Login</span>
          </div>
          <Link to="/cart" className="flex items-center gap-1 md:gap-2 cursor-pointer hover:text-white/70 transition-colors text-sm md:text-base font-medium">
            <div className="relative">
              <ShoppingCart size={20} className="md:w-[22px] md:h-[22px]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-[#0D4008] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Cart</span>
          </Link>

          {/* Hamburger Menu Button - Mobile only */}
          <button 
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-[195] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[380px] bg-[#0D4008] z-[198] lg:hidden overflow-y-auto"
          >
            {/* Close button */}
            <div className="flex justify-end p-4">
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col px-6 pb-12 space-y-1">
              <Link to="/" className="text-white text-xl font-medium py-4 border-b border-white/10">Home</Link>
              
              {/* Shop with expandable sub-items */}
              <div className="border-b border-white/10">
                <div className="flex items-center justify-between py-4">
                  <Link to="/shop" className="text-white text-xl font-medium" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
                  <button onClick={() => setMobileShopExpanded(!mobileShopExpanded)} className="text-white/60 p-1">
                    <ChevronDown size={20} className={`transition-transform duration-300 ${mobileShopExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <AnimatePresence>
                  {mobileShopExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pb-4 space-y-2">
                        {shopCategories.map((cat, i) => (
                          <Link 
                            key={i} 
                            to="/shop"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-white/70 text-base py-2 hover:text-white transition-colors"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Learn with expandable sub-items */}
              <div className="border-b border-white/10">
                <div className="flex items-center justify-between py-4">
                  <Link to="/learn" className="text-white text-xl font-medium" onClick={() => setIsMobileMenuOpen(false)}>Learn</Link>
                  <button onClick={() => setMobileLearnExpanded(!mobileLearnExpanded)} className="text-white/60 p-1">
                    <ChevronDown size={20} className={`transition-transform duration-300 ${mobileLearnExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <AnimatePresence>
                  {mobileLearnExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pb-4 space-y-2">
                        <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-white/70 text-base py-2 hover:text-white transition-colors">
                          <Leaf size={16} /> About Us
                        </Link>
                        <Link to="/videos" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-white/70 text-base py-2 hover:text-white transition-colors">
                          <Video size={16} /> Videos
                        </Link>
                        <Link to="/testimonials" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-white/70 text-base py-2 hover:text-white transition-colors">
                          <Star size={16} /> Testimonials
                        </Link>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <Link to="/contact" className="text-white text-xl font-medium py-4 border-b border-white/10">Contact Us</Link>

              {/* Login in mobile menu */}
              <div className="flex items-center gap-3 text-white text-xl font-medium py-4 border-b border-white/10 cursor-pointer">
                <User size={20} /> Login
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Shop Dropdown */}
      <AnimatePresence>
        {isShopOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
            className="fixed top-20 left-0 right-0 z-[190] bg-[#0D4008] text-white shadow-2xl border-t border-white/5 hidden lg:block"
          >
            <div className="max-w-[1600px] mx-auto grid grid-cols-[350px_1fr] min-h-[500px]">
              {/* Sidebar */}
              <div className="border-r border-white/5 py-12 px-12 space-y-2">
                {shopCategories.map((cat, i) => (
                  <Link 
                    key={i} 
                    to="/shop"
                    onClick={() => setIsShopOpen(false)}
                    className={`flex items-center justify-between py-4 cursor-pointer group transition-all ${cat.active ? 'text-[#4CAF50]' : 'text-white/80 hover:text-white'}`}
                  >
                    <span className="text-xl font-medium tracking-tight">{cat.name}</span>
                    <ArrowRight size={20} className={`opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0 ${cat.active ? 'opacity-100 translate-x-0' : ''}`} />
                  </Link>
                ))}
              </div>

              {/* Product Grid */}
              <div className="p-12">
                <div className="grid grid-cols-4 gap-6">
                  {productsList.map((product, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => {
                        window.location.href = `/product/${product.id}`;
                      }}
                      className="bg-[#163016] rounded-2xl p-6 flex flex-col items-center text-center group cursor-pointer hover:bg-[#1a3a1a] transition-all"
                    >
                      <div className="relative w-full aspect-[3/4] mb-6 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-medium leading-tight text-white/90">{product.name}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-white/40">${product.price.toFixed(2)}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
