import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BestSellers } from './components/BestSellers';
import { Footer } from './components/Footer';
import { motion } from 'motion/react';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';

// Lazy load below-fold home sections
// Lazy load below-fold home sections
const CatalogSection = lazy(() => import('./components/CatalogSection'));
const FounderSection = lazy(() => import('./components/FounderSection'));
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
        <CatalogSection />
        <FounderSection />
        <Features />
        <Social />
      </Suspense>
    </main>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-surface selection:bg-accent selection:text-white">

        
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
