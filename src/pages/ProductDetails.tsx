import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Contact } from '../components/Contact';
import { ProductCard } from '../components/BestSellers';
import { getProductById, productsList } from '../data/products';
import { useCart } from '../context/CartContext';

// Mock Reviews Data
const reviews = [
  {
    id: 1,
    name: 'emily prellberg',
    date: 'July 3, 2025',
    rating: 5,
    text: 'I started taking natural Ashwagandha to help manage stress and improve focus — and I am beyond impressed. Within the first week, I noticed I felt more grounded, less reactive, and way more mentally clear. What I love: Stress relief that works — It’s like my nervous system finally took a deep breath. I’m calmer, more patient, and not as easily overwhelmed. Better sleep — ...',
  },
  {
    id: 2,
    name: 'Efelmira',
    date: 'November 18, 2025',
    rating: 5,
    text: 'This organic ashwagandha supplement is a powerful, clean, and well-formulated option for those looking to support overall wellness, reduce stress, and boost energy. It is not magical or instant, but with consistent use, it could provide reliable and solid results.',
  },
  {
    id: 3,
    name: 'Sydney.',
    date: 'November 20, 2025',
    rating: 5,
    text: 'Awesome product! Can’t live without it',
  },
  {
    id: 4,
    name: 'Sulin',
    date: 'September 18, 2025',
    rating: 4,
    text: 'Great and helps me relax and sleep better along with my other supplements.',
  },
  {
    id: 5,
    name: 'BusyMomOnTheGo',
    date: 'October 30, 2025',
    rating: 5,
    text: "I've been taking NaturalLife Labs Organic Ashwagandha 2100 mg per Serving for a little while now, and honestly, I can feel it working with my body. It's subtle, but in the best way—you know how research says ashwagandha can support stress...",
  }
];

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);
  
  const [selectedPack, setSelectedPack] = useState(1);
  const [purchaseType, setPurchaseType] = useState('subscribe'); // 'one-time' | 'subscribe'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return <div className="min-h-screen flex text-2xl items-center justify-center font-serif text-[#0D4008]">Product not found</div>;
  }

  const oneTimePrice = product.price;
  const subscribePrice = oneTimePrice * 0.85; // 15% off

  const prices = {
    1: { price: subscribePrice, original: oneTimePrice, save: oneTimePrice - subscribePrice },
    2: { price: subscribePrice * 2 * 0.95, original: oneTimePrice * 2, save: (oneTimePrice * 2) - (subscribePrice * 2 * 0.95) },
    3: { price: subscribePrice * 3 * 0.93, original: oneTimePrice * 3, save: (oneTimePrice * 3) - (subscribePrice * 3 * 0.93) },
    4: { price: subscribePrice * 4 * 0.90, original: oneTimePrice * 4, save: (oneTimePrice * 4) - (subscribePrice * 4 * 0.90) },
  };

  const currentPrice = purchaseType === 'subscribe' ? prices[selectedPack as keyof typeof prices].price : oneTimePrice;
  const currentOriginal = purchaseType === 'subscribe' ? prices[selectedPack as keyof typeof prices].original : null;

  const handleAddToCart = () => {
    const planString = `${selectedPack} Pack - ${purchaseType === 'subscribe' ? 'Subscribe & Save' : 'One Time Purchase'}`;
    addToCart({
      ...product,
      quantity: 1, // Buying 1 of this specific pack configuration
      plan: planString,
      finalPrice: currentPrice
    });
    navigate('/cart');
  };

  return (
    <div className="bg-[#F4F7F2] min-h-screen pt-24 pb-12">
      {/* Breadcrumbs */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-8">
        <p className="text-[#4CAF50] text-sm font-medium">
          <Link to="/" className="hover:underline opacity-80">Home</Link> <span className="opacity-50 mx-2">&gt;</span> <span>{product.name}</span>
        </p>
      </div>

      {/* Product Main Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 mb-16 md:mb-24">
        {/* Left: Images */}
        <div className="space-y-6">
          <div className="bg-[#E8F0E5]/50 aspect-[4/5] sm:aspect-[4/5] rounded-[24px] md:rounded-[32px] p-4 sm:p-8 md:p-16 flex items-center justify-center border border-[#0D4008]/5 relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-contain filter drop-shadow-2xl mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Thumbnails */}
          <div className="flex items-center gap-4 relative px-8">
            <button className="absolute left-0 text-[#0D4008]/30 hover:text-[#0D4008] transition-colors"><ChevronLeft size={24} /></button>
            <div className="flex flex-1 gap-4 overflow-x-auto snap-x hide-scrollbar">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-20 h-20 shrink-0 rounded-2xl bg-white/50 border-2 border-transparent hover:border-[#4CAF50] cursor-pointer transition-all snap-start p-2">
                  <img 
                    src={`https://picsum.photos/seed/ash-thumb-${i}/200/200`} 
                    alt={`Thumbnail ${i}`} 
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>
              ))}
            </div>
            <button className="absolute right-0 text-[#0D4008]/30 hover:text-[#0D4008] transition-colors"><ChevronRight size={24} /></button>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="space-y-6">
          <span className="bg-[#98B098] text-white px-3 py-1 text-xs font-bold uppercase rounded">Best Seller</span>
          
          <h1 className="text-4xl md:text-5xl font-serif text-[#0D4008] leading-[1.1]">
            {product.name}
          </h1>

          {/* Amazon Rating Widget */}
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-[#EAF0E8] border border-[#0D4008]/10 rounded-lg px-3 sm:px-4 py-2 flex-wrap">
            <div className="text-lg sm:text-xl font-bold tracking-tighter text-[#0D4008]">amazon</div>
            <span className="font-bold text-[#e47911] text-lg">{product.rating}</span>
            <div className="flex gap-0.5 text-[#e47911]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "transparent"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} className={i >= Math.floor(product.rating) ? "text-gray-400" : ""} />
              ))}
            </div>
            <span className="text-[#0D4008]/70 text-sm font-medium">{(product.reviews).toLocaleString()} reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-4 py-2">
            <span className="text-3xl sm:text-[42px] font-sans font-bold text-[#0D4008] leading-none">₹{currentPrice.toFixed(2)}</span>
            {currentOriginal && (
              <span className="text-xl text-[#0D4008]/50 line-through font-medium mb-1">₹{currentOriginal.toFixed(2)}</span>
            )}
          </div>

          {/* Buy more divider */}
          <div className="flex items-center gap-4 py-4">
            <div className="h-px bg-[#0D4008]/20 flex-1"></div>
            <span className="text-[#0D4008] text-sm font-bold">Buy more, Get more!!</span>
            <div className="h-px bg-[#0D4008]/20 flex-1"></div>
          </div>

          {/* Package Options */}
          <div className="space-y-3">
            {[
              { pack: 1, label: "1 pack", subtext: "Standard Price", price: prices[1].price },
              { pack: 2, label: "2 pack", subtext: "You save 5%", price: prices[2].price, save: prices[2].save, badge: "Most Popular" },
              { pack: 3, label: "3 pack", subtext: "You save 7%", price: prices[3].price, save: prices[3].save },
              { pack: 4, label: "4 pack", subtext: "You save 10%", price: prices[4].price, save: prices[4].save },
            ].map((option) => (
              <label 
                key={option.pack}
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all relative ${
                  selectedPack === option.pack ? 'border-[#0D4008] bg-white' : 'border-[#0D4008]/10 hover:border-[#0D4008]/30 bg-white/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPack === option.pack ? 'border-[#0D4008]' : 'border-[#0D4008]/30'}`}>
                    {selectedPack === option.pack ? <div className="w-2.5 h-2.5 rounded-full bg-[#0D4008]" /> : null}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-[#0D4008]">{option.label}</span>
                      {option.save > 0 && <span className="text-xs font-bold text-[#4CAF50]">Save ₹{option.save.toFixed(2)}</span>}
                    </div>
                    <span className="text-xs text-[#0D4008]/60">{option.subtext}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[#0D4008] text-lg">₹{option.price.toFixed(2)}</span>
                  {option.save > 0 && <div className="text-xs line-through text-[#0D4008]/50">₹{prices[option.pack as keyof typeof prices].original.toFixed(2)}</div>}
                </div>
                {option.badge && (
                  <div className="absolute -top-3 right-4 bg-[#4A5D6B] text-white text-[10px] uppercase font-bold px-2 py-1 rounded">
                    {option.badge}
                  </div>
                )}
                <input 
                  type="radio" 
                  name="pack" 
                  value={option.pack} 
                  checked={selectedPack === option.pack} 
                  onChange={() => setSelectedPack(option.pack)} 
                  className="hidden" 
                />
              </label>
            ))}
          </div>

          <div className="h-6"></div>

          {/* Purchase Type */}
          <div className="space-y-3">
            <label 
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                purchaseType === 'one-time' ? 'border-[#4CAF50] bg-white text-[#4CAF50]' : 'border-[#0D4008]/10 text-[#0D4008]/70 hover:border-[#0D4008]/30 bg-white/50'
              }`}
            >
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'one-time' ? 'border-[#4CAF50]' : 'border-[#0D4008]/30'}`}>
                  {purchaseType === 'one-time' ? <div className="w-2.5 h-2.5 rounded-full bg-[#4CAF50]" /> : null}
                </div>
                One Time Purchase
              </div>
              <span className="font-bold">₹{prices[1].original.toFixed(2)}</span>
              <input type="radio" value="one-time" checked={purchaseType === 'one-time'} onChange={() => setPurchaseType('one-time')} className="hidden" />
            </label>

            <label 
              className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all ${
                purchaseType === 'subscribe' ? 'border-[#4CAF50] bg-[#EAF5E8]' : 'border-[#0D4008]/10 bg-white/50 hover:border-[#0D4008]/30'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-4 text-sm font-medium text-[#0D4008]">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'subscribe' ? 'border-[#0D4008]' : 'border-[#0D4008]/30'}`}>
                    {purchaseType === 'subscribe' ? <div className="w-2.5 h-2.5 rounded-full bg-[#0D4008]" /> : null}
                  </div>
                  Subscribe And Save 
                  <span className="bg-[#FFD166] text-[#0D4008] text-[10px] font-bold px-2 py-0.5 rounded">SAVE 15%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0D4008] text-lg">₹{prices[selectedPack as keyof typeof prices].price.toFixed(2)}</span>
                  <span className="text-xs font-medium text-[#0D4008]/50 line-through">₹{prices[1].original.toFixed(2)}</span>
                </div>
              </div>
              <span className="text-[11px] text-[#0D4008]/80 mt-1 ml-9">Monthly Subscription</span>
              <input type="radio" value="subscribe" checked={purchaseType === 'subscribe'} onChange={() => setPurchaseType('subscribe')} className="hidden" />
            </label>
          </div>

          <div className="space-y-4 pt-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-[#0D4008] text-white font-bold py-4 rounded-xl hover:bg-[#0a3106] transition-colors shadow-xl"
            >
              Add to cart
            </button>
            <p className="text-[11px] text-center text-[#0D4008]/60">
              Pay over time for orders over ₹1500 with <span className="text-[#5A31F4] font-bold">shop Pay</span> <span className="underline cursor-pointer">Learn more</span>
            </p>
          </div>

          {/* Description */}
          <div className="pt-6 border-t border-[#0D4008]/10 space-y-4 text-sm text-[#0D4008]/80 leading-relaxed">
            <h4 className="font-bold tracking-widest uppercase text-xs text-[#4CAF50] flex justify-between items-center cursor-pointer">
              DESCRIPTION
              <ChevronLeft className="rotate-90" size={16} />
            </h4>
            <ul className="list-disc pl-5 space-y-2 marker:text-[#0D4008]/50">
              {product.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 mb-16 md:mb-24">
        <h2 className="text-3xl sm:text-[42px] font-serif text-[#0D4008] text-center mb-8 md:mb-10 leading-none">Amazon Customer Reviews</h2>
        
        {/* Total Widget */}
        <div className="bg-[#EAF0E8] border border-[#0D4008]/5 rounded-2xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-2xl sm:text-4xl font-bold tracking-tighter text-[#0D4008]">amazon</div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#e47911] text-xl">{product.rating}</span>
                <div className="flex text-[#e47911]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "transparent"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} className={i >= Math.floor(product.rating) ? "text-gray-400" : ""} />
                  ))}
                </div>
              </div>
              <span className="text-[#0D4008]/70 font-medium text-sm">{(product.reviews).toLocaleString()} reviews</span>
            </div>
          </div>
        </div>

        {/* Reviews Masonry or Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#EAF0E8] rounded-2xl p-6 border border-[#0D4008]/5 break-inside-avoid shadow-sm hover:shadow-md transition-shadow cursor-default">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-[#0D4008]">{review.name}</h4>
                  <span className="text-sm text-[#0D4008]/50">{review.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-[#e47911]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "transparent"} strokeWidth={i < review.rating ? 0 : 2} />
                    ))}
                  </div>
                  <div className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Check size={10} strokeWidth={3} />
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#0D4008]/80 leading-relaxed font-medium">
                {review.text}
              </p>
              {review.text.length > 150 && (
                <button className="text-[#4CAF50] font-bold text-sm mt-3 hover:underline">Show more</button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Products Section */}
      <section className="bg-white/50 py-24 pb-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
          <h2 className="text-3xl sm:text-[42px] font-serif text-[#0D4008] mb-8 md:mb-12">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsList.filter(p => p.id !== id).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section at the bottom */}
      <Contact />
    </div>
  );
};

export default ProductDetails;
