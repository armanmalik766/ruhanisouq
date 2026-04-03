import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BestSellers } from './components/BestSellers';
import { AboutUs } from './components/AboutUs';
import { Features } from './components/Features';
import { Social } from './components/Social';
import { Footer } from './components/Footer';
import Shop from './pages/Shop';
import Learn from './pages/Learn';
import ContactPage from './pages/ContactPage';
import Videos from './pages/Videos';
import Testimonials from './pages/Testimonials';
import { ProductDetails } from './pages/ProductDetails';
import Cart from './pages/Cart';
import { motion, useScroll, useSpring } from 'motion/react';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';

function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <AboutUs />
      <Features />
      <Social />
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

        <Footer />
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;
