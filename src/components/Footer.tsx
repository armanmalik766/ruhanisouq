import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, ArrowRight, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D4008] py-16 md:py-24 px-4 sm:px-6 md:px-8 text-white border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16"
      >
        <div className="space-y-8">
          <Link to="/" className="flex items-center gap-3">
            <Leaf size={32} className="text-white" />
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-tight text-white uppercase leading-none">ruhanisouq</span>
              <span className="text-[8px] tracking-[0.3em] text-white/60 uppercase mt-1">A HIGHER STANDARD</span>
            </div>
          </Link>
          <p className="text-lg font-light text-white/70 leading-relaxed">
            Setting a higher standard in purity, transparency, and quality for your health and wellness.
          </p>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/profile.php?id=61556748845870" target="_blank" rel="noopener noreferrer">
              <Facebook size={24} className="hover:text-accent transition-colors cursor-pointer" />
            </a>
            <a href="https://www.instagram.com/ruhanisouqcom" target="_blank" rel="noopener noreferrer">
              <Instagram size={24} className="hover:text-accent transition-colors cursor-pointer" />
            </a>
            <a href="https://www.youtube.com/@ruhanisouqcom" target="_blank" rel="noopener noreferrer">
              <Youtube size={24} className="hover:text-accent transition-colors cursor-pointer" />
            </a>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-xl font-serif font-bold text-white">Shop</h4>
          <ul className="space-y-4 text-lg font-light text-white/70">
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/shop">Best Sellers</Link></li>
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/shop">New Arrivals</Link></li>
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/shop">All Products</Link></li>
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/shop">Subscriptions</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-xl font-serif font-bold text-white">Learn</h4>
          <ul className="space-y-4 text-lg font-light text-white/70">
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/learn">About RuhaniSouq</Link></li>
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/videos">Videos</Link></li>
            <li className="hover:text-accent transition-colors cursor-pointer"><Link to="/testimonials">Testimonials</Link></li>

          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-xl font-serif font-bold text-white">Newsletter</h4>
          <p className="text-lg font-light text-white/70">
            Join our community for wellness tips and exclusive offers.
          </p>
          <div className="flex border-b border-white/30 pb-2 group focus-within:border-accent transition-colors">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border-none outline-none flex-1 text-lg font-light placeholder:text-white/30"
            />
            <button className="hover:text-accent transition-colors">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto mt-12 md:mt-24 pt-8 md:pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-sm font-light opacity-50">
        <p>© 2026 ruhanisouq. All rights reserved.</p>
        <div className="flex gap-8">
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-white transition-colors cursor-pointer">Shipping & Returns</span>
        </div>
      </div>
    </footer>
  );
};
