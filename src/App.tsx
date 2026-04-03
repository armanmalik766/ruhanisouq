import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BestSellers } from './components/BestSellers';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';

// Lazy load below-fold home sections
const AboutUs = lazy(() => import('./components/AboutUs').then(m => ({ default: m.AboutUs })));
const Features = lazy(() => import('./components/Features').then(m => ({ default: m.Features })));
const Social = lazy(() => import('./components/Social').then(m => ({ default: m.Social })));

// Lazy load route pages
const Shop = lazy(() => import('./pages/Shop'));
const Learn = lazy(() => import('./pages/Learn'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Videos = lazy(() => import('./pages/Videos'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const ProductDetails = lazy(() => import('./pages/ProductDetails').then(m => ({ default: m.ProductDetails })));
const Cart = lazy(() => import('./pages/Cart'));

function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <Suspense fallback={null}>
        <AboutUs />
        <Features />
        <Social />
      </Suspense>
    </main>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-primary selection:bg-accent selection:text-primary">
        <motion.div
          className="fixed bottom-12 left-12 right-12 h-[2px] bg-white/10 origin-left z-[100] rounded-full overflow-hidden"
        >
          <motion.div 
            className="h-full bg-white"
            style={{ scaleX }}
          />
        </motion.div>
        
        <Header />
        
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/about" element={<Learn />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/collections/all" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;
